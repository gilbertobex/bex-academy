<?php

namespace App\Http\Controllers\Admin\Wiki;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\WikiSpace;
use Inertia\Inertia;
use Illuminate\Support\Str;

class SpaceController extends Controller
{
    public function index()
    {
        $spaces = WikiSpace::withCount(['categories', 'accessGrants'])
            ->with(['categories.articles' => function($q) {
                $q->orderBy('last_updated_at', 'desc');
            }])
            ->get();
        return Inertia::render('Admin/Wiki/Index', [
            'spaces' => $spaces
        ]);
    }

    public function create()
    {
        // Handled via modal in the index
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'icon' => 'nullable|string',
            'is_private' => 'boolean'
        ]);

        $validated['slug'] = Str::slug($validated['name']) . '-' . uniqid();
        $validated['is_private'] = $request->boolean('is_private');

        WikiSpace::create($validated);

        return redirect()->back()->with('success', 'Espacio creado exitosamente.');
    }

    public function update(Request $request, WikiSpace $space)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'icon' => 'nullable|string',
            'is_private' => 'boolean'
        ]);

        if ($request->name !== $space->name) {
            $validated['slug'] = Str::slug($validated['name']) . '-' . uniqid();
        }

        $validated['is_private'] = $request->boolean('is_private');

        $space->update($validated);

        return redirect()->back()->with('success', 'Espacio actualizado exitosamente.');
    }

    public function destroy(WikiSpace $space)
    {
        $space->delete();
        return redirect()->back()->with('success', 'Espacio eliminado.');
    }
}
