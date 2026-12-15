<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\WikiPublication;
use Illuminate\Http\Request;

class WikiPublicationController extends Controller
{
    public function index()
    {
        $publications = WikiPublication::with('author')
            ->orderBy('updated_at', 'desc')
            ->paginate(15);
            
        return inertia('Admin/WikiBex/Index', [
            'publications' => $publications
        ]);
    }

    public function create()
    {
        return inertia('Admin/WikiBex/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'code' => 'nullable|string|max:50',
            'excerpt' => 'nullable|string',
            'status' => 'required|in:DRAFT,PUBLISHED,ARCHIVED',
            'visibility' => 'required|in:PUBLIC,INTERNAL',
            'tags' => 'nullable|string',
        ]);

        $validated['author_id'] = auth()->id();
        
        // Parse tags if they come as string
        if (isset($validated['tags'])) {
            $validated['tags'] = array_map('trim', explode(',', $validated['tags']));
        }

        $publication = WikiPublication::create($validated);

        return redirect()->route('admin.wikibex.publications.edit', $publication->id)
            ->with('success', 'Publicación creada. Ahora puedes agregar bloques de contenido.');
    }

    public function edit(WikiPublication $publication)
    {
        $publication->load('blocks');
        return inertia('Admin/WikiBex/Edit', [
            'publication' => $publication
        ]);
    }

    public function update(Request $request, WikiPublication $publication)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'code' => 'nullable|string|max:50',
            'excerpt' => 'nullable|string',
            'status' => 'required|in:DRAFT,PUBLISHED,ARCHIVED',
            'visibility' => 'required|in:PUBLIC,INTERNAL',
            'tags' => 'nullable|string',
        ]);

        if (isset($validated['tags'])) {
            $validated['tags'] = array_map('trim', explode(',', $validated['tags']));
        } else {
            $validated['tags'] = null;
        }

        $publication->update($validated);

        // Versioning logic for published changes
        if ($publication->status === 'PUBLISHED') {
            $publication->versions()->create([
                'block_snapshot' => $publication->blocks()->get()->toArray(),
                'modified_by' => auth()->id()
            ]);
        }

        return redirect()->back()->with('success', 'Publicación actualizada.');
    }

    public function destroy(WikiPublication $publication)
    {
        $publication->delete();
        return redirect()->route('admin.wikibex.publications.index')->with('success', 'Publicación eliminada.');
    }
}
