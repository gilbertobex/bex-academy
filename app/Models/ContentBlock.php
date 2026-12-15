<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ContentBlock extends Model
{
    use HasFactory;

    protected $fillable = ['blockable_id', 'blockable_type', 'type', 'content', 'order'];

    protected $casts = [
        'content' => 'array',
    ];

    public function blockable()
    {
        return $this->morphTo();
    }
}
