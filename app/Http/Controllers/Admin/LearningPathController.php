<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\LearningPath;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;

class LearningPathController extends Controller
{
    public function index()
    {
        $learningPaths = LearningPath::with('creator')->latest()->get();
        return Inertia::render('Admin/LearningPaths/Index', [
            'learningPaths' => $learningPaths
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:DRAFT,PUBLISHED,ARCHIVED',
            'visibility' => 'required|in:INTERNAL,PUBLIC'
        ]);

        $validated['slug'] = Str::slug($validated['title']) . '-' . uniqid();
        $validated['created_by'] = $request->user()->id;

        LearningPath::create($validated);

        return redirect()->back()->with('success', 'Ruta creada exitosamente.');
    }

    public function show(LearningPath $learningPath)
    {
        $learningPath->load(['courses.creator', 'creator']);
        return Inertia::render('Admin/LearningPaths/Show', [
            'learningPath' => $learningPath
        ]);
    }

    public function update(Request $request, LearningPath $learningPath)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:DRAFT,PUBLISHED,ARCHIVED',
            'visibility' => 'required|in:INTERNAL,PUBLIC'
        ]);

        if ($request->title !== $learningPath->title) {
            $validated['slug'] = Str::slug($validated['title']) . '-' . uniqid();
        }

        $learningPath->update($validated);

        return redirect()->back()->with('success', 'Ruta actualizada exitosamente.');
    }

    public function destroy(LearningPath $learningPath)
    {
        $learningPath->delete();
        return redirect()->route('admin.learning-paths.index')->with('success', 'Ruta eliminada.');
    }
}
