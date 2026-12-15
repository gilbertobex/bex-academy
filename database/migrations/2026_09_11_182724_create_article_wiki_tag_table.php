<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('article_wiki_tag', function (Blueprint $table) {
            $table->id();
            $table->foreignId('wiki_article_id')->constrained()->cascadeOnDelete();
            $table->foreignId('wiki_tag_id')->constrained()->cascadeOnDelete();
            
            $table->unique(['wiki_article_id', 'wiki_tag_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('article_wiki_tag');
    }
};
