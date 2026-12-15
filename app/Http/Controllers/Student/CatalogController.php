<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\LearningPath;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CatalogController extends Controller
{
    public function index(\App\Services\AcademyAccessService $accessService)
    {
        $user = auth()->user();
        
        $query = LearningPath::withCount('courses');

        if ($user->isExternal()) {
            if (!$user->company_id) {
                $paths = collect(); // Empty collection if no company
            } else {
                $licensedPathIds = $user->company->licenses()
                    ->where('status', 'ACTIVE')
                    ->whereDate('start_date', '<=', now())
                    ->whereDate('end_date', '>=', now())
                    ->with('learningPaths')
                    ->get()
                    ->flatMap->learningPaths->pluck('id')->unique();
                
                $query->whereIn('id', $licensedPathIds)->where('visibility', 'PUBLIC');
                $paths = $query->get();
            }
        } else {
            $paths = $query->get();
        }

        return Inertia::render('Student/Catalog/Index', [
            'learningPaths' => $paths
        ]);
    }

    public function show($slug, \App\Services\AcademyAccessService $accessService)
    {
        $path = LearningPath::where('slug', $slug)
            ->with(['courses' => function ($query) {
                $query->withCount('modules')
                      ->with(['modules.lessons']);
            }])
            ->firstOrFail();

        if (!$accessService->hasAccessToLearningPath(auth()->user(), $path)) {
            abort(403, 'Tu empresa no tiene una licencia activa para esta ruta de aprendizaje.');
        }

        $completedCourseIds = [];
        $user = auth()->user();
        
        if ($user) {
            $completedLessonIds = $user->completedLessons()->pluck('lesson_id')->toArray();
            
            foreach ($path->courses as $course) {
                $courseLessonIds = collect($course->modules)->flatMap->lessons->pluck('id')->toArray();
                
                if (count($courseLessonIds) > 0) {
                    $completedCourseLessons = array_intersect($courseLessonIds, $completedLessonIds);
                    if (count($completedCourseLessons) === count($courseLessonIds)) {
                        $completedCourseIds[] = $course->id;
                    }
                }
                // Limpiar la relación modules para no enviar data innecesaria al frontend
                unset($course->modules);
            }
        }

        return Inertia::render('Student/Catalog/Show', [
            'learningPath' => $path,
            'completedCourseIds' => $completedCourseIds
        ]);
    }
}
