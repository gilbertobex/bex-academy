<?php

namespace App\Services;

use App\Models\User;
use App\Models\Course;
use App\Models\LearningPath;

class AcademyAccessService
{
    /**
     * Determine if the user has access to the given course via a valid license.
     */
    public function hasAccessToCourse(User $user, Course $course): bool
    {
        if ($user->isInternal()) {
            return true; // Internal users access logic is handled by standard roles/permissions.
        }

        if (!$user->company_id) {
            return false;
        }

        return $user->company->licenses()
            ->where('status', 'ACTIVE')
            ->whereDate('start_date', '<=', now())
            ->whereDate('end_date', '>=', now())
            ->where(function ($query) use ($course) {
                // Course is directly licensed
                $query->whereHas('courses', function ($q) use ($course) {
                    $q->where('course_id', $course->id);
                })
                // Or course is inside a learning path that is licensed
                ->orWhereHas('learningPaths', function ($q) use ($course) {
                    $q->where('learning_path_id', $course->learning_path_id);
                });
            })
            ->exists();
    }

    /**
     * Determine if the user has access to the given learning path via a valid license.
     */
    public function hasAccessToLearningPath(User $user, LearningPath $learningPath): bool
    {
        if ($user->isInternal()) {
            return true;
        }

        if (!$user->company_id) {
            return false;
        }

        return $user->company->licenses()
            ->where('status', 'ACTIVE')
            ->whereDate('start_date', '<=', now())
            ->whereDate('end_date', '>=', now())
            ->whereHas('learningPaths', function ($q) use ($learningPath) {
                $q->where('learning_path_id', $learningPath->id);
            })
            ->exists();
    }
}
