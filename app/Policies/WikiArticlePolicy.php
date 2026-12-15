<?php

namespace App\Policies;

use App\Models\User;
use App\Models\WikiArticle;
use App\Services\WikiAccessService;
use Illuminate\Auth\Access\Response;

class WikiArticlePolicy
{
    protected WikiAccessService $wikiAccessService;

    public function __construct(WikiAccessService $wikiAccessService)
    {
        $this->wikiAccessService = $wikiAccessService;
    }

    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return true; // Query filtering handles lists
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, WikiArticle $wikiArticle): bool
    {
        return $this->wikiAccessService->hasAccessToArticle($user, $wikiArticle);
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        // Must be internal or an authorized instructor
        return $user->type === 'INTERNAL' || $user->hasRole('INSTRUCTOR');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, WikiArticle $wikiArticle): bool
    {
        if ($user->hasRole('SUPER_ADMIN') || $user->hasRole('CONTENT_ADMIN')) {
            return true;
        }

        // The author can edit their own article
        return $user->id === $wikiArticle->author_id;
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, WikiArticle $wikiArticle): bool
    {
        return $user->hasRole('SUPER_ADMIN') || $user->hasRole('CONTENT_ADMIN');
    }
}
