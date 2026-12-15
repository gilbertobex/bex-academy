<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WikiPublicationVersion extends Model
{
    use HasFactory;

    protected $fillable = [
        'wiki_publication_id',
        'block_snapshot',
        'modified_by'
    ];

    protected $casts = [
        'block_snapshot' => 'array',
    ];

    public function publication()
    {
        return $this->belongsTo(WikiPublication::class, 'wiki_publication_id');
    }

    public function modifier()
    {
        return $this->belongsTo(User::class, 'modified_by');
    }
}
