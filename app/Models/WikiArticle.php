<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WikiArticle extends Model
{
    //
    protected $fillable = [
        'wiki_category_id',
        'author_id',
        'title',
        'slug',
        'content',
        'status',
        'views_count',
        'last_updated_at',
    ];

    protected $casts = [
        'last_updated_at' => 'datetime',
    ];

    public function category()
    {
        return $this->belongsTo(WikiCategory::class, 'wiki_category_id');
    }

    public function author()
    {
        return $this->belongsTo(User::class, 'author_id');
    }

    public function versions()
    {
        return $this->hasMany(WikiArticleVersion::class);
    }

    public function tags()
    {
        return $this->belongsToMany(WikiTag::class, 'article_wiki_tag');
    }

    public function relatedArticles()
    {
        return $this->belongsToMany(WikiArticle::class, 'wiki_article_relations', 'article_id', 'related_article_id');
    }

    public function accessGrants()
    {
        return $this->morphMany(WikiAccessGrant::class, 'grantable');
    }
}
