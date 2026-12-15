<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WikiPublicationComment extends Model
{
    use HasFactory;

    protected $fillable = [
        'wiki_publication_id',
        'user_id',
        'body',
    ];

    public function publication()
    {
        return $this->belongsTo(WikiPublication::class, 'wiki_publication_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
