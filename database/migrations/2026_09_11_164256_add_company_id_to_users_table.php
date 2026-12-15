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
        Schema::table('users', function (Blueprint $table) {
            $table->foreignId('company_id')->nullable()->constrained()->nullOnDelete();
        });

        // Mapeo de datos (Legacy)
        \Illuminate\Support\Facades\DB::table('users')
            ->where('type', 'interno')
            ->update(['type' => 'INTERNAL']);

        \Illuminate\Support\Facades\DB::table('users')
            ->where('type', 'aliado')
            ->update(['type' => 'EXTERNAL']);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (Schema::hasColumn('users', 'company_id')) {
                $table->dropForeign(['company_id']);
                $table->dropColumn('company_id');
            }
        });

        \Illuminate\Support\Facades\DB::table('users')
            ->where('type', 'INTERNAL')
            ->update(['type' => 'interno']);

        \Illuminate\Support\Facades\DB::table('users')
            ->where('type', 'EXTERNAL')
            ->update(['type' => 'aliado']);
    }
};
