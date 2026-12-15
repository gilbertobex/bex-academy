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
        Schema::create('wiki_publication_versions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('wiki_publication_id')->constrained()->onDelete('cascade');
            $table->json('block_snapshot'); // Store all blocks state at this point
            $table->foreignId('modified_by')->constrained('users')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('wiki_publication_versions');
    }
};
