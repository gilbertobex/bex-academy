<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WikiCategory extends Model
{
    //
    protected $fillable = [
        'wiki_space_id',
        'parent_id',
        'name',
        'slug',
        'description',
        'order',
    ];

    public function space()
    {
        return $this->belongsTo(WikiSpace::class, 'wiki_space_id');
    }

    public function parent()
    {
        return $this->belongsTo(WikiCategory::class, 'parent_id');
    }

    public function children()
    {
        return $this->hasMany(WikiCategory::class, 'parent_id');
    }

    public function articles()
    {
        return $this->hasMany(WikiArticle::class);
    }
}
