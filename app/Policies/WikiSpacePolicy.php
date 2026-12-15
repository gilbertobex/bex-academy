<?php

namespace App\Policies;

use App\Models\User;
use App\Models\WikiSpace;
use App\Services\WikiAccessService;
use Illuminate\Auth\Access\Response;

class WikiSpacePolicy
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
        return true; // Filtering happens at the query level
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, WikiSpace $wikiSpace): bool
    {
        return $this->wikiAccessService->hasAccessToSpace($user, $wikiSpace);
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->hasRole('SUPER_ADMIN') || $user->hasRole('CONTENT_ADMIN');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, WikiSpace $wikiSpace): bool
    {
        return $user->hasRole('SUPER_ADMIN') || $user->hasRole('CONTENT_ADMIN');
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, WikiSpace $wikiSpace): bool
    {
        return $user->hasRole('SUPER_ADMIN');
    }
}
