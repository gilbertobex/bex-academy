<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LearningPath extends Model
{
    use HasFactory;

    protected $fillable = ['title', 'slug', 'description', 'status', 'visibility', 'created_by'];

    public function courses()
    {
        return $this->hasMany(Course::class)->orderBy('order');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function licenses()
    {
        return $this->belongsToMany(License::class);
    }
}
