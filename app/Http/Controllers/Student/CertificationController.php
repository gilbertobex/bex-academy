<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CertificationController extends Controller
{
    public function index(Request $request)
    {
        // Obtenemos los intentos aprobados ordenados por la puntuación más alta para que siempre 
        // muestre el mejor intento en caso de haberlo repetido en el pasado
        $certifications = $request->user()->quizAttempts()
            ->where('passed', true)
            ->with(['quiz.course.learningPath', 'user'])
            ->orderByDesc('score')
            ->get()
            ->unique('quiz_id')
            ->values();

        $gamification = \App\Services\GamificationService::calculateFor($request->user());

        return Inertia::render('Student/Certifications/Index', [
            'certifications' => $certifications,
            'gamification' => [
                'points' => $gamification['points'],
                'rank' => $gamification['rank'],
                'nextLevelPoints' => $gamification['nextLevelPoints'],
                'levelProgress' => $gamification['levelProgress']
            ]
        ]);
    }
}
