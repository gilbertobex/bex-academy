<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\WikiArticle;
use App\Services\WikiAccessService;
use Illuminate\Support\Facades\Auth;

class WikiSearchController extends Controller
{
    protected WikiAccessService $accessService;

    public function __construct(WikiAccessService $accessService)
    {
        $this->accessService = $accessService;
    }

    public function search(Request $request)
    {
        $query = $request->input('q');

        if (empty($query) || strlen($query) < 2) {
            return response()->json([]);
        }

        $user = Auth::user();

        // 1. Search for published articles matching the keyword in title, content, or tags
        $articlesQuery = WikiArticle::with(['category.space', 'tags', 'author'])
            ->where('status', 'PUBLISHED')
            ->where(function ($q) use ($query) {
                $q->where('title', 'like', "%{$query}%")
                  ->orWhere('content', 'like', "%{$query}%")
                  ->orWhereHas('tags', function ($tagQuery) use ($query) {
                      $tagQuery->where('name', 'like', "%{$query}%");
                  });
            })
            ->latest('last_updated_at')
            ->limit(50) // Limit DB results to prevent memory overload
            ->get();

        // 2. Filter in-memory using the robust AccessService to ensure strict isolation
        $accessibleArticles = $articlesQuery->filter(function ($article) use ($user) {
            return $this->accessService->hasAccessToArticle($user, $article);
        })->take(10); // Return top 10 matches for the dropdown

        // 3. Format response for the frontend
        $formattedResults = $accessibleArticles->map(function ($article) {
            return [
                'id' => $article->id,
                'title' => $article->title,
                'slug' => $article->slug,
                'space_name' => $article->category->space->name ?? 'General',
                'category_name' => $article->category->name ?? 'Sin Categoría',
                'snippet' => \Str::limit(strip_tags($article->content), 80),
                'url' => route('wiki.articles.show', $article->slug) // Will define this route later
            ];
        });

        return response()->json($formattedResults->values());
    }
}
