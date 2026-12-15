<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DiagnosticResult extends Model
{
    use HasFactory;

    protected $fillable = [
        'company_id',
        'diagnostic_test_id',
        'total_score',
        'maturity_level',
        'recommended_path_id',
        'answers',
    ];

    protected $casts = [
        'answers' => 'array',
    ];

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function test()
    {
        return $this->belongsTo(DiagnosticTest::class, 'diagnostic_test_id');
    }

    public function recommendedPath()
    {
        return $this->belongsTo(LearningPath::class, 'recommended_path_id');
    }
}
