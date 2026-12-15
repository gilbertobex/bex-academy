<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DiagnosticQuestion extends Model
{
    use HasFactory;

    protected $fillable = [
        'diagnostic_test_id',
        'question_text',
        'category',
        'order',
    ];

    public function test()
    {
        return $this->belongsTo(DiagnosticTest::class, 'diagnostic_test_id');
    }

    public function options()
    {
        return $this->hasMany(DiagnosticOption::class)->orderBy('order');
    }
}
