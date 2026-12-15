<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Lesson;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CourseViewerController extends Controller
{
    public function show($slug, \App\Services\AcademyAccessService $accessService)
    {
        $course = Course::where('slug', $slug)
            ->with(['modules' => function ($query) {
                $query->with(['lessons' => function ($q) {
                          $q->orderBy('order');
                      }])
                      ->orderBy('order');
            }, 'quizzes' => function($q) {
                $q->where('is_active', true)->with('questions');
            }])
            ->firstOrFail();

        if (!$accessService->hasAccessToCourse(auth()->user(), $course)) {
            abort(403, 'Tu empresa no tiene una licencia activa para este curso.');
        }

        // Encontrar primera lección para redirigir automáticamente
        $firstModule = $course->modules->first();
        $firstLesson = $firstModule ? $firstModule->lessons->first() : null;

        if ($firstLesson) {
            return redirect()->route('student.courses.lesson', ['courseSlug' => $course->slug, 'lessonSlug' => $firstLesson->slug]);
        }

        return Inertia::render('Student/Course/Viewer', [
            'course' => $course,
            'currentLesson' => null,
            'activeQuiz' => null
        ]);
    }

    public function lesson($courseSlug, $lessonSlug, \App\Services\AcademyAccessService $accessService)
    {
        $course = Course::where('slug', $courseSlug)
            ->with(['modules' => function ($query) {
                $query->with(['lessons' => function ($q) {
                          $q->orderBy('order');
                      }])
                      ->orderBy('order');
            }, 'quizzes' => function($q) {
                $q->where('is_active', true)->with('questions');
            }])
            ->firstOrFail();

        if (!$accessService->hasAccessToCourse(auth()->user(), $course)) {
            abort(403, 'Tu empresa no tiene una licencia activa para este curso.');
        }

        $lesson = Lesson::where('slug', $lessonSlug)
            ->with(['contentBlocks' => function ($query) {
                $query->orderBy('order');
            }])
            ->firstOrFail();

        $completedLessons = auth()->user()->completedLessons()->whereIn('lesson_id', $course->modules->flatMap->lessons->pluck('id'))->pluck('lesson_id');

        return Inertia::render('Student/Course/Viewer', [
            'course' => $course,
            'currentLesson' => $lesson,
            'activeQuiz' => null,
            'completedLessons' => $completedLessons
        ]);
    }

    public function showQuiz($courseSlug, $quizId, \App\Services\AcademyAccessService $accessService)
    {
        $course = Course::where('slug', $courseSlug)
            ->with(['learningPath', 'modules' => function ($query) {
                $query->with(['lessons' => function ($q) {
                          $q->orderBy('order');
                      }])
                      ->orderBy('order');
            }, 'quizzes' => function($q) {
                $q->where('is_active', true)->with('questions');
            }])
            ->firstOrFail();

        if (!$accessService->hasAccessToCourse(auth()->user(), $course)) {
            abort(403, 'Tu empresa no tiene una licencia activa para este curso.');
        }

        $quiz = $course->quizzes->where('id', $quizId)->firstOrFail();
        
        $passedAttempt = $quiz->attempts()->where('user_id', auth()->id())->where('passed', true)->orderByDesc('score')->first();
        $failedAttemptsCount = $quiz->attempts()->where('user_id', auth()->id())->where('passed', false)->count();
        
        $flash = session('flash');
        
        if ($passedAttempt && !$flash) {
            $flash = [
                'success' => "Ya has aprobado esta evaluación con un {$passedAttempt->score}%.",
                'score' => $passedAttempt->score,
                'passed' => true,
                'already_passed' => true, // Flag for the frontend
            ];
        } else if (!$passedAttempt && $failedAttemptsCount >= 3 && !$flash) {
            $flash = [
                'error' => "Has agotado tus 3 intentos para esta evaluación. Contacta a un administrador para solicitar otro intento.",
                'locked' => true,
            ];
        }

        return Inertia::render('Student/Course/Viewer', [
            'course' => $course,
            'currentLesson' => null,
            'activeQuiz' => $quiz,
            'flash' => $flash
        ]);
    }

    public function attemptQuiz(Request $request, $courseSlug, $quizId, \App\Services\AcademyAccessService $accessService)
    {
        $course = Course::where('slug', $courseSlug)->firstOrFail();
        
        if (!$accessService->hasAccessToCourse(auth()->user(), $course)) {
            abort(403, 'Tu empresa no tiene una licencia activa para este curso.');
        }

        $quiz = $course->quizzes()->where('id', $quizId)->with('questions')->firstOrFail();
        
        $passedAttempt = $quiz->attempts()->where('user_id', auth()->id())->where('passed', true)->orderByDesc('score')->first();
        if ($passedAttempt) {
            return redirect()->back()->with('flash', [
                'success' => "Ya has aprobado esta evaluación con un {$passedAttempt->score}%.",
                'score' => $passedAttempt->score,
                'passed' => true,
                'already_passed' => true,
            ]);
        }

        $failedAttemptsCount = $quiz->attempts()->where('user_id', auth()->id())->where('passed', false)->count();
        if ($failedAttemptsCount >= 3) {
            return redirect()->back()->with('flash', [
                'error' => "Has agotado tus 3 intentos para esta evaluación. Contacta a un administrador para solicitar otro intento.",
                'locked' => true,
            ]);
        }
        
        $answers = $request->input('answers', []);
        
        $correctCount = 0;
        $totalQuestions = $quiz->questions->count();
        $results = [];
        
        foreach ($quiz->questions as $question) {
            $userAnswer = $answers[$question->id] ?? null;
            $isCorrect = $userAnswer == $question->correct_answer;
            if ($isCorrect) {
                $correctCount++;
            }
            $results[$question->id] = [
                'is_correct' => $isCorrect,
                'user_answer' => $userAnswer,
                'correct_answer' => $question->correct_answer,
            ];
        }
        
        $score = $totalQuestions > 0 ? round(($correctCount / $totalQuestions) * 100) : 0;
        $passed = $score >= $quiz->min_score_to_pass;
        
        $quiz->attempts()->create([
            'user_id' => auth()->id(),
            'score' => $score,
            'passed' => $passed,
            'answers' => $answers,
            'completed_at' => now(),
        ]);
        
        return redirect()->back()->with('flash', [
            'success' => "Obtuviste $score%. " . ($passed ? '¡Aprobaste!' : 'Reprobaste. Inténtalo de nuevo.'),
            'score' => $score,
            'passed' => $passed,
            'results' => $results,
        ]);
    }

    public function completeLesson(Request $request, $courseSlug, $lessonSlug, \App\Services\AcademyAccessService $accessService)
    {
        $course = Course::where('slug', $courseSlug)->firstOrFail();
        
        if (!$accessService->hasAccessToCourse(auth()->user(), $course)) {
            abort(403, 'Tu empresa no tiene una licencia activa para este curso.');
        }

        $lesson = Lesson::where('slug', $lessonSlug)->firstOrFail();
        
        auth()->user()->completedLessons()->syncWithoutDetaching([
            $lesson->id => ['completed_at' => now()]
        ]);

        return back();
    }
}
