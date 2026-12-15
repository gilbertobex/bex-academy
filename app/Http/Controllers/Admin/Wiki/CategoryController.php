<?php

namespace App\Http\Controllers\Admin\Wiki;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\WikiCategory;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'wiki_space_id' => 'required|exists:wiki_spaces,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        $validated['slug'] = Str::slug($validated['name']) . '-' . uniqid();
        $validated['order'] = WikiCategory::where('wiki_space_id', $validated['wiki_space_id'])->max('order') + 1;

        WikiCategory::create($validated);

        return redirect()->back()->with('success', 'Categoría creada exitosamente.');
    }

    public function update(Request $request, WikiCategory $category)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        if ($request->name !== $category->name) {
            $validated['slug'] = Str::slug($validated['name']) . '-' . uniqid();
        }

        $category->update($validated);

        return redirect()->back()->with('success', 'Categoría actualizada exitosamente.');
    }

    public function destroy(WikiCategory $category)
    {
        // Check if there are articles
        if ($category->articles()->count() > 0) {
            return redirect()->back()->with('error', 'No se puede eliminar la categoría porque contiene artículos.');
        }

        $category->delete();
        return redirect()->back()->with('success', 'Categoría eliminada.');
    }
}
