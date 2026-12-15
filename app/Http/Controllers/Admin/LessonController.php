<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Lesson;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;

class LessonController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'module_id' => 'required|exists:modules,id',
            'title' => 'required|string|max:255',
            'status' => 'required|in:DRAFT,PUBLISHED,ARCHIVED'
        ]);

        $validated['slug'] = Str::slug($validated['title']) . '-' . uniqid();
        $validated['created_by'] = $request->user()->id;
        $validated['order'] = Lesson::where('module_id', $validated['module_id'])->max('order') + 1;

        Lesson::create($validated);

        return redirect()->back()->with('success', 'Lección creada exitosamente.');
    }

    public function show(Lesson $lesson)
    {
        $lesson->load(['contentBlocks', 'creator', 'module.course.learningPath']);
        return Inertia::render('Admin/Lessons/Show', [
            'lesson' => $lesson
        ]);
    }

    public function update(Request $request, Lesson $lesson)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'status' => 'required|in:DRAFT,PUBLISHED,ARCHIVED',
            'order' => 'integer'
        ]);

        if ($request->title !== $lesson->title) {
            $validated['slug'] = Str::slug($validated['title']) . '-' . uniqid();
        }

        $lesson->update($validated);

        return redirect()->back()->with('success', 'Lección actualizada exitosamente.');
    }

    public function destroy(Lesson $lesson)
    {
        $moduleId = $lesson->module_id;
        $lesson->delete();
        return redirect()->route('admin.modules.show', $moduleId)->with('success', 'Lección eliminada.');
    }
}
