<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('wiki_publication_likes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('wiki_publication_id')->constrained('wiki_publications')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->timestamps();

            $table->unique(['wiki_publication_id', 'user_id']);
        });

        Schema::create('wiki_publication_comments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('wiki_publication_id')->constrained('wiki_publications')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->text('body');
            $table->timestamps();

            $table->index(['wiki_publication_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('wiki_publication_comments');
        Schema::dropIfExists('wiki_publication_likes');
    }
};
