<?php

namespace App\Services;

use App\Models\User;
use App\Models\WikiSpace;
use App\Models\WikiArticle;
use App\Models\WikiAccessGrant;
use Illuminate\Database\Eloquent\Model;

class WikiAccessService
{
    /**
     * Check if a user has access to a specific Wiki Space.
     */
    public function hasAccessToSpace(User $user, WikiSpace $space): bool
    {
        // 1. Super Admin always has access
        if ($user->hasRole('SUPER_ADMIN')) {
            return true;
        }

        // 2. If it's a public space and the user is internal, grant access
        if (!$space->is_private && $user->type === 'INTERNAL') {
            return true;
        }

        // 3. Check explicit access grants
        return $this->checkGrants($user, $space);
    }

    /**
     * Check if a user has access to a specific Wiki Article.
     */
    public function hasAccessToArticle(User $user, WikiArticle $article): bool
    {
        // Articles inherit access from their space, but can also have explicit grants
        $space = $article->category->space;

        // If they have explicit access to the article, grant it
        if ($this->checkGrants($user, $article)) {
            return true;
        }

        // Otherwise, fallback to space-level access
        return $this->hasAccessToSpace($user, $space);
    }

    /**
     * Helper: Check if there's any matching grant for this user, their roles, or their company.
     */
    protected function checkGrants(User $user, Model $grantable): bool
    {
        $query = WikiAccessGrant::where('grantable_type', get_class($grantable))
            ->where('grantable_id', $grantable->id);

        $query->where(function ($q) use ($user) {
            // Check direct user grant
            $q->orWhere(function ($sq) use ($user) {
                $sq->where('assignee_type', User::class)
                   ->where('assignee_id', $user->id);
            });

            // Check company grant (if user is external and has a company)
            if ($user->type === 'EXTERNAL' && $user->company_id) {
                $q->orWhere(function ($sq) use ($user) {
                    $sq->where('assignee_type', \App\Models\Company::class)
                       ->where('assignee_id', $user->company_id);
                });
            }

            // Check role grant
            $roles = $user->roles->pluck('id')->toArray();
            if (!empty($roles)) {
                $q->orWhere(function ($sq) use ($roles) {
                    $sq->where('assignee_type', \Spatie\Permission\Models\Role::class)
                       ->whereIn('assignee_id', $roles);
                });
            }
        });

        return $query->exists();
    }
}
