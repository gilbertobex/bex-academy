<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContentBlock;
use Illuminate\Http\Request;

class ContentBlockController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'blockable_id' => 'required|integer',
            'blockable_type' => 'required|string',
            'type' => 'required|in:text,video,image,heading,heading3,heading4,list,ordered_list,warning,rich_text,table',
            'content' => 'required_without_all:image_file,video_file|string|nullable',
            'image_file' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
            'video_file' => 'nullable|mimes:mp4,webm,ogg|max:51200'
        ]);

        if ($request->hasFile('image_file')) {
            $path = $request->file('image_file')->store('content_blocks', 'public');
            $validated['content'] = \Illuminate\Support\Facades\Storage::url($path);
        } elseif ($request->hasFile('video_file')) {
            $path = $request->file('video_file')->store('content_blocks/videos', 'public');
            $validated['content'] = \Illuminate\Support\Facades\Storage::url($path);
        }

        $validated['order'] = ContentBlock::where('blockable_id', $validated['blockable_id'])
            ->where('blockable_type', $validated['blockable_type'])
            ->max('order') + 1;

        ContentBlock::create($validated);

        return redirect()->back()->with('success', 'Bloque agregado.');
    }

    public function update(Request $request, ContentBlock $contentBlock)
    {
        $validated = $request->validate([
            'type' => 'required|in:text,video,image,heading,heading3,heading4,list,ordered_list,warning,rich_text,table',
            'content' => 'required_without_all:image_file,video_file|string|nullable',
            'image_file' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
            'video_file' => 'nullable|mimes:mp4,webm,ogg|max:51200',
            'order' => 'integer'
        ]);

        if ($request->hasFile('image_file')) {
            $path = $request->file('image_file')->store('content_blocks', 'public');
            $validated['content'] = \Illuminate\Support\Facades\Storage::url($path);
        } elseif ($request->hasFile('video_file')) {
            $path = $request->file('video_file')->store('content_blocks/videos', 'public');
            $validated['content'] = \Illuminate\Support\Facades\Storage::url($path);
        }

        $contentBlock->update($validated);

        return redirect()->back()->with('success', 'Bloque actualizado.');
    }

    public function destroy(ContentBlock $contentBlock)
    {
        $contentBlock->delete();
        return redirect()->back()->with('success', 'Bloque eliminado.');
    }

    public function reorder(Request $request)
    {
        $validated = $request->validate([
            'blocks' => 'required|array',
            'blocks.*.id' => 'required|exists:content_blocks,id',
            'blocks.*.order' => 'required|integer'
        ]);

        foreach ($validated['blocks'] as $blockData) {
            ContentBlock::where('id', $blockData['id'])->update(['order' => $blockData['order']]);
        }

        return redirect()->back()->with('success', 'Orden actualizado.');
    }
}
