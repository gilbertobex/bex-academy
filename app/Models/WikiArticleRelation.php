<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WikiArticleRelation extends Model
{
    //
    protected $fillable = [
        'article_id',
        'related_article_id',
    ];

    public function article()
    {
        return $this->belongsTo(WikiArticle::class, 'article_id');
    }

    public function relatedArticle()
    {
        return $this->belongsTo(WikiArticle::class, 'related_article_id');
    }
}
