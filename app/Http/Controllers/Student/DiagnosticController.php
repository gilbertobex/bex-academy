<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\DiagnosticTest;
use App\Models\DiagnosticResult;
use App\Models\LearningPath;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DiagnosticController extends Controller
{
    /**
     * Display the diagnostic landing/intro page.
     */
    public function index()
    {
        // For the MVP, we just fetch the first active test.
        $test = DiagnosticTest::where('is_active', true)->first();

        // Check if the user's company already took a diagnostic.
        $user = auth()->user();
        $previousResult = null;
        
        if ($user && $user->company_id && $test) {
            $previousResult = DiagnosticResult::where('company_id', $user->company_id)
                ->where('diagnostic_test_id', $test->id)
                ->with('recommendedPath')
                ->latest()
                ->first();
        }

        return Inertia::render('Student/Diagnostic/Index', [
            'test' => $test,
            'previousResult' => $previousResult,
        ]);
    }

    /**
     * Start the wizard for the test.
     */
    public function show($slug)
    {
        $test = DiagnosticTest::where('slug', $slug)
            ->where('is_active', true)
            ->with(['questions' => function($q) {
                $q->with(['options' => function($o) {
                    $o->orderBy('order');
                }])->orderBy('order');
            }])
            ->firstOrFail();

        return Inertia::render('Student/Diagnostic/TestWizard', [
            'test' => $test
        ]);
    }

    /**
     * Process the submitted test.
     */
    public function submit(Request $request, $slug)
    {
        $test = DiagnosticTest::where('slug', $slug)->firstOrFail();
        $user = auth()->user();

        // Requires a company to associate the diagnostic result, unless it's an internal user testing it.
        if (!$user->company_id && $user->type !== 'INTERNAL') {
            abort(403, 'Debes pertenecer a una empresa para realizar el diagnóstico corporativo.');
        }

        $answers = $request->input('answers', []); // format: [ question_id => option_id ]
        $totalScore = 0;
        
        // Calculate score
        foreach ($answers as $questionId => $optionId) {
            $option = \App\Models\DiagnosticOption::find($optionId);
            if ($option && $option->diagnostic_question_id == $questionId) {
                $totalScore += $option->score_value;
            }
        }

        // Simple maturity logic for MVP
        $maturityLevel = 'Básico';
        if ($totalScore > 50 && $totalScore <= 80) {
            $maturityLevel = 'Intermedio';
        } elseif ($totalScore > 80) {
            $maturityLevel = 'Avanzado';
        }

        // Recommend a learning path. MVP: pick the first one, or pick randomly if multiple.
        // In a real scenario, this would be mapped to specific weaknesses.
        $recommendedPath = LearningPath::first();

        $result = DiagnosticResult::create([
            'company_id' => $user->company_id,
            'diagnostic_test_id' => $test->id,
            'total_score' => $totalScore,
            'maturity_level' => $maturityLevel,
            'recommended_path_id' => $recommendedPath ? $recommendedPath->id : null,
            'answers' => $answers,
        ]);

        return redirect()->route('diagnostic.result', ['id' => $result->id])
            ->with('flash', ['success' => 'Diagnóstico completado exitosamente.']);
    }

    /**
     * Show the results dashboard.
     */
    public function result($id)
    {
        $user = auth()->user();

        $query = DiagnosticResult::where('id', $id)->with(['test', 'recommendedPath']);
        
        if ($user->type !== 'INTERNAL') {
            $query->where('company_id', $user->company_id);
        }

        $result = $query->firstOrFail();

        return Inertia::render('Student/Diagnostic/Result', [
            'result' => $result
        ]);
    }
}
