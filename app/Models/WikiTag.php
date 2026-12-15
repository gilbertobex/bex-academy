<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WikiTag extends Model
{
    //
    protected $fillable = [
        'name',
        'slug',
    ];

    public function articles()
    {
        return $this->belongsToMany(WikiArticle::class, 'article_wiki_tag');
    }
}
