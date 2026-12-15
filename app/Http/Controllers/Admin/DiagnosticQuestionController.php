<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DiagnosticTest;
use App\Models\DiagnosticQuestion;
use App\Models\DiagnosticOption;
use Illuminate\Http\Request;

class DiagnosticQuestionController extends Controller
{
    public function store(Request $request, DiagnosticTest $test)
    {
        $data = $request->validate([
            'question_text' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'order' => 'integer',
        ]);

        if (!isset($data['order'])) {
            $data['order'] = $test->questions()->max('order') + 1;
        }

        $test->questions()->create($data);

        return redirect()->back()->with('success', 'Pregunta agregada.');
    }

    public function destroy(DiagnosticQuestion $question)
    {
        $question->delete();
        return redirect()->back()->with('success', 'Pregunta eliminada.');
    }

    public function storeOption(Request $request, DiagnosticQuestion $question)
    {
        $data = $request->validate([
            'option_text' => 'required|string|max:255',
            'score_value' => 'required|integer',
            'order' => 'integer',
        ]);

        if (!isset($data['order'])) {
            $data['order'] = $question->options()->max('order') + 1;
        }

        $question->options()->create($data);

        return redirect()->back()->with('success', 'Opción agregada.');
    }

    public function destroyOption(DiagnosticOption $option)
    {
        $option->delete();
        return redirect()->back()->with('success', 'Opción eliminada.');
    }
}
