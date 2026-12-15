<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\WikiSpace;
use App\Models\WikiArticle;
use App\Services\WikiAccessService;
use Illuminate\Support\Facades\Auth;

class WikiController extends Controller
{
    protected WikiAccessService $accessService;

    public function __construct(WikiAccessService $accessService)
    {
        $this->accessService = $accessService;
    }

    public function index()
    {
        $user = Auth::user();

        // Get all spaces
        $allSpaces = WikiSpace::all();

        // Filter in memory to ensure strict access
        $accessibleSpaces = $allSpaces->filter(function ($space) use ($user) {
            return $this->accessService->hasAccessToSpace($user, $space);
        })->values();

        return Inertia::render('Wiki/Index', [
            'spaces' => $accessibleSpaces
        ]);
    }

    public function showSpace($slug)
    {
        $user = Auth::user();
        $space = WikiSpace::where('slug', $slug)->with(['categories.articles' => function($query) {
            $query->where('status', 'PUBLISHED');
        }])->firstOrFail();

        // Authorize via Policy / Service
        $this->authorize('view', $space);

        return Inertia::render('Wiki/SpaceShow', [
            'space' => $space
        ]);
    }

    public function showArticle($slug)
    {
        $user = Auth::user();
        $article = WikiArticle::where('slug', $slug)->with(['category.space', 'author', 'tags', 'relatedArticles'])->firstOrFail();

        // Authorize via Policy / Service
        $this->authorize('view', $article);

        // Increment views
        $article->increment('views_count');

        return Inertia::render('Wiki/ArticleShow', [
            'article' => $article
        ]);
    }
}
