<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

use App\Traits\HasContentBlocks;

class WikiPublication extends Model
{
    use HasFactory, HasContentBlocks;

    protected $fillable = [
        'title',
        'code',
        'excerpt',
        'status',
        'visibility',
        'tags',
        'author_id'
    ];

    protected $casts = [
        'tags' => 'array',
    ];

    public function author()
    {
        return $this->belongsTo(User::class, 'author_id');
    }

    public function versions()
    {
        return $this->hasMany(WikiPublicationVersion::class);
    }

    public function companies()
    {
        return $this->belongsToMany(Company::class, 'company_wiki_publication');
    }

    public function blocks()
    {
        return $this->contentBlocks();
    }

    public function likes()
    {
        return $this->hasMany(WikiPublicationLike::class, 'wiki_publication_id');
    }

    public function comments()
    {
        return $this->hasMany(WikiPublicationComment::class, 'wiki_publication_id');
    }
}
