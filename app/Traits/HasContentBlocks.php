<?php

namespace App\Traits;

use App\Models\ContentBlock;

trait HasContentBlocks
{
    /**
     * Get all of the model's content blocks.
     */
    public function contentBlocks()
    {
        return $this->morphMany(ContentBlock::class, 'blockable')->orderBy('order');
    }
}
