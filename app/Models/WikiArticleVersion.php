<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WikiArticleVersion extends Model
{
    //
    protected $fillable = [
        'wiki_article_id',
        'editor_id',
        'content',
        'commit_message',
    ];

    public function article()
    {
        return $this->belongsTo(WikiArticle::class, 'wiki_article_id');
    }

    public function editor()
    {
        return $this->belongsTo(User::class, 'editor_id');
    }
}
