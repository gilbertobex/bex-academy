<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Quiz;
use App\Models\Question;
use Illuminate\Http\Request;
use Inertia\Inertia;

class QuizController extends Controller
{
    public function show(Course $course, Quiz $quiz)
    {
        $quiz->load('questions');
        return Inertia::render('Admin/Quizzes/Show', [
            'course' => $course,
            'quiz' => $quiz
        ]);
    }

    public function store(Request $request, Course $course)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'min_score_to_pass' => 'required|integer|min:0|max:100',
        ]);

        $quiz = $course->quizzes()->create($validated);

        return redirect()->route('admin.courses.show', $course->id)->with('success', 'Evaluación creada correctamente.');
    }

    public function storeQuestion(Request $request, Course $course, Quiz $quiz)
    {
        $validated = $request->validate([
            'question_text' => 'required|string',
            'options' => 'required|array',
            'correct_answer' => 'required|string',
        ]);

        $quiz->questions()->create([
            'question_text' => $validated['question_text'],
            'options' => $validated['options'],
            'correct_answer' => $validated['correct_answer'],
            'order' => $quiz->questions()->count() + 1
        ]);

        return redirect()->back()->with('success', 'Pregunta añadida.');
    }

    public function destroyQuestion(Course $course, Quiz $quiz, Question $question)
    {
        $question->delete();
        return redirect()->back()->with('success', 'Pregunta eliminada.');
    }
}
