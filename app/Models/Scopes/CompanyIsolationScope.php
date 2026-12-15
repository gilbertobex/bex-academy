<?php

namespace App\Models\Scopes;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Scope;

class CompanyIsolationScope implements Scope
{
    /**
     * Apply the scope to a given Eloquent query builder.
     */
    public function apply(Builder $builder, Model $model): void
    {
        // Solamente aplicar el scope si hay un usuario autenticado y es externo
        if (auth()->hasUser() && auth()->user()->isExternal()) {
            $column = $model instanceof \App\Models\Company ? 'id' : 'company_id';
            $builder->where($model->getTable() . '.' . $column, auth()->user()->company_id);
        }
    }
}
