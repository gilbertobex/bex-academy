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
        Schema::table('wiki_publications', function (Blueprint $table) {
            $table->enum('visibility', ['PUBLIC', 'INTERNAL'])->default('INTERNAL')->after('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('wiki_publications', function (Blueprint $table) {
            $table->dropColumn('visibility');
        });
    }
};

