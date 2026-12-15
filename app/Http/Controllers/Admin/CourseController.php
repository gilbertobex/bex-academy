<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;

class CourseController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'learning_path_id' => 'required|exists:learning_paths,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:DRAFT,PUBLISHED,ARCHIVED'
        ]);

        $validated['slug'] = Str::slug($validated['title']) . '-' . uniqid();
        $validated['created_by'] = $request->user()->id;
        $validated['order'] = Course::where('learning_path_id', $validated['learning_path_id'])->max('order') + 1;

        Course::create($validated);

        return redirect()->back()->with('success', 'Curso creado exitosamente.');
    }

    public function show(Course $course)
    {
        $course->load(['modules' => function($query) {
            $query->orderBy('order');
        }, 'creator', 'learningPath', 'quizzes']);
        
        return Inertia::render('Admin/Courses/Show', [
            'course' => $course
        ]);
    }

    public function update(Request $request, Course $course)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:DRAFT,PUBLISHED,ARCHIVED',
            'order' => 'integer'
        ]);

        if ($request->title !== $course->title) {
            $validated['slug'] = Str::slug($validated['title']) . '-' . uniqid();
        }

        $course->update($validated);

        return redirect()->back()->with('success', 'Curso actualizado exitosamente.');
    }

    public function destroy(Course $course)
    {
        $learningPathId = $course->learning_path_id;
        $course->delete();
        return redirect()->route('admin.learning-paths.show', $learningPathId)->with('success', 'Curso eliminado.');
    }
}
