<?php

namespace App\Services;

use App\Models\User;
use App\Models\Course;

class GamificationService
{
    /**
     * Calcula los puntos, rango y progreso de un usuario.
     */
    public static function calculateFor(User $user)
    {
        $completedLessonsCount = $user->completedLessons()->count();
        $passedQuizzesCount = $user->quizAttempts()->where('passed', true)->distinct('quiz_id')->count();

        // 50 puntos por cada lección, 150 puntos por cada curso completado (evaluación aprobada)
        $points = ($completedLessonsCount * 50) + ($passedQuizzesCount * 150);
        
        $totalLessonsInSystem = \App\Models\Lesson::count();
        $progressPercentage = $totalLessonsInSystem > 0 ? round(($completedLessonsCount / $totalLessonsInSystem) * 100) : 0;
        
        // Determinar Rango según el tipo de usuario
        $rank = self::determineRank($points, $user->type);

        // Puntos para el siguiente nivel
        $nextLevelPoints = self::getNextLevelPoints($points);

        // Progreso hacia el siguiente nivel
        $levelProgress = min(100, round(($points / $nextLevelPoints) * 100));

        return [
            'points' => $points,
            'rank' => $rank,
            'nextLevelPoints' => $nextLevelPoints,
            'levelProgress' => $levelProgress,
            'progressPercentage' => $progressPercentage,
            'completedCoursesCount' => $passedQuizzesCount,
        ];
    }

    private static function determineRank(int $points, string $userType): string
    {
        if ($userType === 'INTERNAL') {
            if ($points < 100) return 'Novato';
            if ($points < 300) return 'Aprendiz';
            if ($points < 500) return 'Consultor Junior';
            if ($points < 1000) return 'Consultor BEX';
            return 'Experto BEX';
        } else {
            // EXTERNAL (Aliados y Clientes)
            if ($points < 100) return 'Principiante';
            if ($points < 300) return 'Explorador BEX';
            if ($points < 500) return 'Usuario Avanzado';
            if ($points < 1000) return 'Especialista BEX';
            return 'BEX Master';
        }
    }

    private static function getNextLevelPoints(int $points): int
    {
        if ($points < 100) return 100;
        if ($points < 300) return 300;
        if ($points < 500) return 500;
        if ($points < 1000) return 1000;
        return 1000; // Nivel máximo, se queda en 1000
    }
}
