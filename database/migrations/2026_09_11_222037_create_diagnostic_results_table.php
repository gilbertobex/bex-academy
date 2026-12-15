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
        Schema::create('diagnostic_results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained()->cascadeOnDelete();
            $table->foreignId('diagnostic_test_id')->constrained()->cascadeOnDelete();
            $table->integer('total_score')->default(0);
            $table->string('maturity_level')->nullable();
            $table->foreignId('recommended_path_id')->nullable()->constrained('learning_paths')->nullOnDelete();
            $table->json('answers')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('diagnostic_results');
    }
};
