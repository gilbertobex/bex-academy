<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class DiagnosticTest extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'title',
        'slug',
        'description',
        'is_active',
    ];

    public function questions()
    {
        return $this->hasMany(DiagnosticQuestion::class)->orderBy('order');
    }

    public function results()
    {
        return $this->hasMany(DiagnosticResult::class);
    }
}
