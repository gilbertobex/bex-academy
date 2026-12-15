<?php

namespace App\Http\Controllers;

use App\Models\WikiPublication;
use App\Models\WikiPublicationComment;
use Illuminate\Http\Request;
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
            ->withCount(['likes', 'comments'])
            ->orderBy('updated_at', 'desc')
            ->take(10)
            ->get();

        return Inertia::render('WikiBex/Index', [
            'latestPublications' => $publications,
        ]);
    }

    public function search(Request $request)
    {
        $term = $request->query('q');

        $query = $this->getAuthorizedPublicationsQuery()
            ->withCount(['likes', 'comments']);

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
        $user = auth()->user();
        $canModerate = $user->hasAnyRole(['SUPER_ADMIN', 'CONTENT_ADMIN']);

        $publication = $this->getAuthorizedPublicationsQuery()
            ->with([
                'blocks' => function ($q) {
                    $q->orderBy('order');
                },
                'author' => function ($q) {
                    $q->withoutGlobalScopes()->select('id', 'name', 'last_name');
                },
                'comments' => function ($q) {
                    $q->latest()->with([
                        'user' => function ($uq) {
                            $uq->withoutGlobalScopes()->select('id', 'name', 'last_name');
                        },
                    ]);
                },
            ])
            ->withCount(['likes', 'comments'])
            ->findOrFail($id);

        $isLiked = $publication->likes()
            ->where('user_id', $user->id)
            ->exists();

        $comments = $publication->comments->map(function (WikiPublicationComment $comment) use ($user, $canModerate) {
            return [
                'id' => $comment->id,
                'body' => $comment->body,
                'created_at' => $comment->created_at?->toISOString(),
                'user' => $comment->user ? [
                    'id' => $comment->user->id,
                    'name' => $comment->user->name,
                    'last_name' => $comment->user->last_name,
                ] : null,
                'can_delete' => $canModerate || $comment->user_id === $user->id,
            ];
        });

        return Inertia::render('WikiBex/Show', [
            'publication' => $publication,
            'isLiked' => $isLiked,
            'likesCount' => $publication->likes_count,
            'comments' => $comments,
        ]);
    }

    public function toggleLike($id)
    {
        $user = auth()->user();
        $publication = $this->getAuthorizedPublicationsQuery()->findOrFail($id);

        $existingLike = $publication->likes()
            ->where('user_id', $user->id)
            ->first();

        if ($existingLike) {
            $existingLike->delete();
            $liked = false;
        } else {
            $publication->likes()->create([
                'user_id' => $user->id,
            ]);
            $liked = true;
        }

        $likesCount = $publication->likes()->count();

        if (request()->expectsJson()) {
            return response()->json([
                'liked' => $liked,
                'likes_count' => $likesCount,
            ]);
        }

        return back();
    }

    public function storeComment(Request $request, $id)
    {
        $publication = $this->getAuthorizedPublicationsQuery()->findOrFail($id);

        $validated = $request->validate([
            'body' => ['required', 'string', 'min:2', 'max:2000'],
        ], [
            'body.required' => 'Por favor escribe un comentario antes de publicar.',
            'body.min' => 'El comentario debe tener al menos 2 caracteres.',
            'body.max' => 'El comentario no puede superar los 2000 caracteres.',
        ]);

        $publication->comments()->create([
            'user_id' => $request->user()->id,
            'body' => trim($validated['body']),
        ]);

        return back();
    }

    public function destroyComment(Request $request, $id, WikiPublicationComment $comment)
    {
        $publication = $this->getAuthorizedPublicationsQuery()->findOrFail($id);

        if ((int) $comment->wiki_publication_id !== (int) $publication->id) {
            abort(404);
        }

        $user = $request->user();
        $canModerate = $user->hasAnyRole(['SUPER_ADMIN', 'CONTENT_ADMIN']);

        if (! $canModerate && (int) $comment->user_id !== (int) $user->id) {
            abort(403, 'No tienes permiso para eliminar este comentario.');
        }

        $comment->delete();

        return back();
    }
}
