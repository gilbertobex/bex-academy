<?php

namespace App\Http\Controllers\Admin\Wiki;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\WikiAccessGrant;
use Inertia\Inertia;

class AccessGrantController extends Controller
{
    public function index()
    {
        // For the AccessManager React view
        $grants = WikiAccessGrant::with(['grantable', 'assignee'])->get();
        return Inertia::render('Admin/Wiki/AccessManager', [
            'grants' => $grants,
            'companies' => \App\Models\Company::where('status', 'ACTIVE')->get(),
            'roles' => \Spatie\Permission\Models\Role::all(),
            'spaces' => \App\Models\WikiSpace::where('is_private', true)->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'grantable_type' => 'required|string',
            'grantable_id' => 'required|integer',
            'assignee_type' => 'required|string',
            'assignee_id' => 'required|integer',
        ]);

        // Convert the simple string types from frontend into fully qualified class names
        $grantableClass = $validated['grantable_type'] === 'Space' ? \App\Models\WikiSpace::class : \App\Models\WikiArticle::class;
        $assigneeClass = $validated['assignee_type'] === 'Company' ? \App\Models\Company::class : \Spatie\Permission\Models\Role::class;

        WikiAccessGrant::firstOrCreate([
            'grantable_type' => $grantableClass,
            'grantable_id' => $validated['grantable_id'],
            'assignee_type' => $assigneeClass,
            'assignee_id' => $validated['assignee_id'],
        ]);

        return redirect()->back()->with('success', 'Permiso concedido exitosamente.');
    }

    public function destroy(WikiAccessGrant $grant)
    {
        $grant->delete();
        return redirect()->back()->with('success', 'Permiso revocado.');
    }
}
