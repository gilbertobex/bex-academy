<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\WikiPublication;
use Inertia\Inertia;

class WikiBexController extends Controller
{
    private function getAuthorizedPublicationsQuery()
    {
        $user = auth()->user();
        $query = WikiPublication::where('status', 'PUBLISHED');

        if (! $user->isInternal()) {
            $query->where('visibility', 'PUBLIC');
        }

        return $query;
    }

    public function index()
    {
        $publications = $this->getAuthorizedPublicationsQuery()
            ->orderBy('updated_at', 'desc')
            ->take(10)
            ->get();

        return Inertia::render('WikiBex/Index', [
            'latestPublications' => $publications
        ]);
    }

    public function search(Request $request)
    {
        $term = $request->query('q');
        
        $query = $this->getAuthorizedPublicationsQuery();

        if ($term) {
            $query->where(function ($q) use ($term) {
                $q->where('title', 'LIKE', "%{$term}%")
                  ->orWhere('code', 'LIKE', "%{$term}%")
                  ->orWhere('excerpt', 'LIKE', "%{$term}%")
                  ->orWhereJsonContains('tags', $term)
                  ->orWhereHas('blocks', function ($bq) use ($term) {
                      $bq->where('content', 'LIKE', "%{$term}%");
                  });
            });
        }

        $results = $query->orderBy('updated_at', 'desc')->paginate(20);

        return response()->json($results);
    }

    public function show($id)
    {
        $publication = $this->getAuthorizedPublicationsQuery()
            ->with(['blocks' => function ($q) {
                $q->orderBy('order');
            }, 'author'])
            ->findOrFail($id);

        return Inertia::render('WikiBex/Show', [
            'publication' => $publication
        ]);
    }
}
