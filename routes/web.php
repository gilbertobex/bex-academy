<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return redirect()->route('login');
});

Route::get('/dashboard', function () {
    $user = auth()->user();
    $gamification = \App\Services\GamificationService::calculateFor($user);

    return Inertia::render('Dashboard', [
        'progressPercentage' => $gamification['progressPercentage'],
        'completedCoursesCount' => $gamification['completedCoursesCount'],
        'gamification' => [
            'points' => $gamification['points'],
            'rank' => $gamification['rank'],
            'nextLevelPoints' => $gamification['nextLevelPoints'],
            'levelProgress' => $gamification['levelProgress']
        ]
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

use App\Http\Controllers\Admin\LearningPathController;
use App\Http\Controllers\Admin\CourseController;
use App\Http\Controllers\Admin\ModuleController;
use App\Http\Controllers\Admin\LessonController;
use App\Http\Controllers\Admin\ContentBlockController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\QuizController;

use App\Http\Controllers\Student\CatalogController;
use App\Http\Controllers\Student\CourseViewerController;

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Student Routes (LMS)
    Route::middleware('license:lms')->group(function () {
        Route::get('/certifications', [\App\Http\Controllers\Student\CertificationController::class, 'index'])->name('student.certifications.index');
        Route::get('/catalog', [CatalogController::class, 'index'])->name('catalog.index');
        Route::get('/catalog/{slug}', [CatalogController::class, 'show'])->name('catalog.show');
        Route::get('/learn/{slug}', [CourseViewerController::class, 'show'])->name('student.courses.show');
        Route::get('/learn/{courseSlug}/lesson/{lessonSlug}', [CourseViewerController::class, 'lesson'])->name('student.courses.lesson');
        Route::post('/learn/{courseSlug}/lesson/{lessonSlug}/complete', [CourseViewerController::class, 'completeLesson'])->name('student.courses.lesson.complete');
        Route::get('/learn/{courseSlug}/quiz/{quizId}', [CourseViewerController::class, 'showQuiz'])->name('student.courses.quiz.show');
        Route::post('/learn/{courseSlug}/quiz/{quizId}', [CourseViewerController::class, 'attemptQuiz'])->name('student.courses.quiz.attempt');
    });
    
    // Diagnostic Center MVP
    Route::middleware('license:diagnostic')->group(function () {
        Route::get('/diagnostic', [\App\Http\Controllers\Student\DiagnosticController::class, 'index'])->name('diagnostic.index');
        Route::get('/diagnostic/test/{slug}', [\App\Http\Controllers\Student\DiagnosticController::class, 'show'])->name('diagnostic.test');
        Route::post('/diagnostic/test/{slug}', [\App\Http\Controllers\Student\DiagnosticController::class, 'submit'])->name('diagnostic.submit');
        Route::get('/diagnostic/result/{id}', [\App\Http\Controllers\Student\DiagnosticController::class, 'result'])->name('diagnostic.result');
    });

    // WikiBEX Frontend Routes
    Route::group([], function () {
        Route::get('/wikibex/search', [\App\Http\Controllers\WikiBexController::class, 'search'])->name('wikibex.search');
        Route::get('/wikibex', [\App\Http\Controllers\WikiBexController::class, 'index'])->name('wikibex.index');
        Route::get('/wikibex/{id}', [\App\Http\Controllers\WikiBexController::class, 'show'])->name('wikibex.show');
        Route::post('/wikibex/{id}/like', [\App\Http\Controllers\WikiBexController::class, 'toggleLike'])->name('wikibex.like');
        Route::post('/wikibex/{id}/comments', [\App\Http\Controllers\WikiBexController::class, 'storeComment'])->name('wikibex.comments.store');
        Route::delete('/wikibex/{id}/comments/{comment}', [\App\Http\Controllers\WikiBexController::class, 'destroyComment'])->name('wikibex.comments.destroy');
    });

    // CMS Admin Routes
    Route::middleware([\App\Http\Middleware\EnsureInternalUser::class, 'role:SUPER_ADMIN|CONTENT_ADMIN'])->prefix('admin')->name('admin.')->group(function () {
        Route::resource('companies', \App\Http\Controllers\Admin\CompanyController::class);
        Route::post('companies/{company}/licenses', [\App\Http\Controllers\Admin\LicenseController::class, 'store'])->name('companies.licenses.store');
        Route::put('licenses/{license}', [\App\Http\Controllers\Admin\LicenseController::class, 'update'])->name('licenses.update');
        Route::delete('licenses/{license}', [\App\Http\Controllers\Admin\LicenseController::class, 'destroy'])->name('licenses.destroy');

        // Wiki Administration
        Route::prefix('wikibex')->name('wikibex.')->group(function () {
            Route::resource('publications', \App\Http\Controllers\Admin\WikiPublicationController::class);
            Route::post('upload-image', [\App\Http\Controllers\Admin\Wiki\WikiImageController::class, 'store'])->name('upload-image');
            Route::get('grants', [\App\Http\Controllers\Admin\Wiki\AccessGrantController::class, 'index'])->name('grants.index');
            Route::post('grants', [\App\Http\Controllers\Admin\Wiki\AccessGrantController::class, 'store'])->name('grants.store');
            Route::delete('grants/{grant}', [\App\Http\Controllers\Admin\Wiki\AccessGrantController::class, 'destroy'])->name('grants.destroy');
        });

        // API Integrations
        Route::resource('api-keys', \App\Http\Controllers\Admin\ApiKeyController::class)->only(['index', 'store', 'destroy']);

        Route::resource('learning-paths', LearningPathController::class);
        Route::resource('courses', CourseController::class)->except(['index', 'create', 'edit']);
        
        // Quizzes
        Route::post('courses/{course}/quizzes', [QuizController::class, 'store'])->name('courses.quizzes.store');
        Route::get('courses/{course}/quizzes/{quiz}', [QuizController::class, 'show'])->name('courses.quizzes.show');
        Route::post('courses/{course}/quizzes/{quiz}/questions', [QuizController::class, 'storeQuestion'])->name('courses.quizzes.questions.store');
        Route::delete('courses/{course}/quizzes/{quiz}/questions/{question}', [QuizController::class, 'destroyQuestion'])->name('courses.quizzes.questions.destroy');

        Route::resource('modules', ModuleController::class)->except(['index', 'create', 'edit']);
        Route::resource('lessons', LessonController::class)->except(['index', 'create', 'edit']);
        Route::resource('content-blocks', ContentBlockController::class)
            ->parameters(['content-blocks' => 'contentBlock'])
            ->only(['store', 'update', 'destroy']);
        Route::post('content-blocks/reorder', [ContentBlockController::class, 'reorder'])->name('content-blocks.reorder');
        Route::resource('users', UserController::class)->except(['create', 'show', 'edit']);
        Route::get('users/{user}/exhausted-quizzes', [UserController::class, 'exhaustedQuizzes'])->name('users.exhausted-quizzes');
        Route::post('users/{user}/reset-quiz/{quiz}', [UserController::class, 'resetQuizAttempts'])->name('users.reset-quiz');

        // Diagnostic Administration
        Route::prefix('diagnostic')->name('diagnostic.')->group(function () {
            Route::resource('tests', \App\Http\Controllers\Admin\DiagnosticTestController::class);
            Route::post('tests/{test}/questions', [\App\Http\Controllers\Admin\DiagnosticQuestionController::class, 'store'])->name('questions.store');
            Route::delete('questions/{question}', [\App\Http\Controllers\Admin\DiagnosticQuestionController::class, 'destroy'])->name('questions.destroy');
            Route::post('questions/{question}/options', [\App\Http\Controllers\Admin\DiagnosticQuestionController::class, 'storeOption'])->name('options.store');
            Route::delete('options/{option}', [\App\Http\Controllers\Admin\DiagnosticQuestionController::class, 'destroyOption'])->name('options.destroy');
        });
    });
});

require __DIR__.'/auth.php';
