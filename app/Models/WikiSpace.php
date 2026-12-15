<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WikiSpace extends Model
{
    //
    protected $fillable = [
        'name',
        'slug',
        'description',
        'icon',
        'is_private',
    ];

    protected $casts = [
        'is_private' => 'boolean',
    ];

    public function categories()
    {
        return $this->hasMany(WikiCategory::class);
    }

    public function accessGrants()
    {
        return $this->morphMany(WikiAccessGrant::class, 'grantable');
    }
}
