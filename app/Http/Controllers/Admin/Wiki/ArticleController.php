<?php

namespace App\Http\Controllers\Admin\Wiki;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\WikiArticle;
use App\Models\WikiCategory;
use App\Models\WikiSpace;
use Inertia\Inertia;
use Illuminate\Support\Str;

class ArticleController extends Controller
{
    public function index(Request $request)
    {
        $query = WikiArticle::with(['category.space', 'author']);

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where('title', 'like', "%{$search}%");
        }

        if ($request->filled('space_id')) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('wiki_space_id', $request->space_id);
            });
        }

        $articles = $query->orderBy('last_updated_at', 'desc')->paginate(15)->withQueryString();
        $spaces = WikiSpace::all();

        return Inertia::render('Admin/Wiki/ArticlesIndex', [
            'articles' => $articles,
            'spaces' => $spaces,
            'filters' => $request->only(['search', 'space_id'])
        ]);
    }

    public function create(Request $request)
    {
        $spaces = WikiSpace::with('categories')->get();
        return Inertia::render('Admin/Wiki/ArticleEditor', [
            'spaces' => $spaces,
            'defaultSpaceId' => $request->query('space_id')
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'wiki_category_id' => 'required|exists:wiki_categories,id',
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'status' => 'required|in:DRAFT,PUBLISHED,ARCHIVED',
        ]);

        $validated['author_id'] = auth()->id();
        $validated['slug'] = Str::slug($validated['title']) . '-' . uniqid();
        $validated['last_updated_at'] = now();

        $article = WikiArticle::create($validated);

        return redirect()->route('admin.wiki.articles.index')->with('success', 'Artículo creado exitosamente.');
    }

    public function edit(WikiArticle $article)
    {
        $spaces = WikiSpace::with('categories')->get();
        return Inertia::render('Admin/Wiki/ArticleEditor', [
            'spaces' => $spaces,
            'article' => $article
        ]);
    }

    public function update(Request $request, WikiArticle $article)
    {
        $validated = $request->validate([
            'wiki_category_id' => 'required|exists:wiki_categories,id',
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'status' => 'required|in:DRAFT,PUBLISHED,ARCHIVED',
            'commit_message' => 'nullable|string'
        ]);

        if ($request->title !== $article->title) {
            $validated['slug'] = Str::slug($validated['title']) . '-' . uniqid();
        }

        $validated['last_updated_at'] = now();

        // Save version history
        $article->versions()->create([
            'editor_id' => auth()->id(),
            'content' => $article->content, // Save the old content before updating
            'commit_message' => $validated['commit_message'] ?? 'Actualización general'
        ]);

        $article->update($validated);

        return redirect()->route('admin.wiki.articles.index')->with('success', 'Artículo actualizado exitosamente.');
    }

    public function destroy(WikiArticle $article)
    {
        $article->delete();
        return redirect()->back()->with('success', 'Artículo eliminado.');
    }
}
