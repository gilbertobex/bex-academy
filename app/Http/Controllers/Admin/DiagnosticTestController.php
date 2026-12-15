<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DiagnosticTest;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;

class DiagnosticTestController extends Controller
{
    public function index()
    {
        $tests = DiagnosticTest::withCount('questions')->latest()->get();
        return Inertia::render('Admin/Diagnostic/Index', [
            'tests' => $tests
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'is_active' => 'boolean',
        ]);
        
        $data['slug'] = Str::slug($data['title']);
        
        DiagnosticTest::create($data);
        
        return redirect()->back()->with('success', 'Test de diagnóstico creado exitosamente.');
    }

    public function show(DiagnosticTest $test)
    {
        $test->load('questions.options');
        return Inertia::render('Admin/Diagnostic/Builder', [
            'diagnosticTest' => $test
        ]);
    }

    public function update(Request $request, DiagnosticTest $test)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'is_active' => 'boolean',
        ]);
        
        $test->update($data);
        
        return redirect()->back()->with('success', 'Test actualizado.');
    }

    public function destroy(DiagnosticTest $test)
    {
        $test->delete();
        return redirect()->back()->with('success', 'Test eliminado.');
    }
}
