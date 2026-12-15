<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    use HasFactory;

    protected $fillable = ['learning_path_id', 'title', 'slug', 'description', 'order', 'status', 'created_by'];

    public function learningPath()
    {
        return $this->belongsTo(LearningPath::class);
    }

    public function modules()
    {
        return $this->hasMany(Module::class)->orderBy('order');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function quizzes()
    {
        return $this->hasMany(Quiz::class);
    }

    public function licenses()
    {
        return $this->belongsToMany(License::class);
    }
}
