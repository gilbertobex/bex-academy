<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Module;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;

class ModuleController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'course_id' => 'required|exists:courses,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:DRAFT,PUBLISHED,ARCHIVED'
        ]);

        $validated['slug'] = Str::slug($validated['title']) . '-' . uniqid();
        $validated['created_by'] = $request->user()->id;
        $validated['order'] = Module::where('course_id', $validated['course_id'])->max('order') + 1;

        Module::create($validated);

        return redirect()->back()->with('success', 'Módulo creado exitosamente.');
    }

    public function show(Module $module)
    {
        $module->load(['lessons.creator', 'creator', 'course.learningPath']);
        return Inertia::render('Admin/Modules/Show', [
            'module' => $module
        ]);
    }

    public function update(Request $request, Module $module)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:DRAFT,PUBLISHED,ARCHIVED',
            'order' => 'integer'
        ]);

        if ($request->title !== $module->title) {
            $validated['slug'] = Str::slug($validated['title']) . '-' . uniqid();
        }

        $module->update($validated);

        return redirect()->back()->with('success', 'Módulo actualizado exitosamente.');
    }

    public function destroy(Module $module)
    {
        $courseId = $module->course_id;
        $module->delete();
        return redirect()->route('admin.courses.show', $courseId)->with('success', 'Módulo eliminado.');
    }
}
