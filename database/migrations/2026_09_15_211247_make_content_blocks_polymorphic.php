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
        Schema::table('content_blocks', function (Blueprint $table) {
            $table->unsignedBigInteger('blockable_id')->nullable()->after('id');
            $table->string('blockable_type')->nullable()->after('blockable_id');
        });

        // Migrate existing data
        \Illuminate\Support\Facades\DB::table('content_blocks')->update([
            'blockable_id' => \Illuminate\Support\Facades\DB::raw('lesson_id'),
            'blockable_type' => 'App\\Models\\Lesson',
        ]);

        Schema::table('content_blocks', function (Blueprint $table) {
            // Make them not null now that data is migrated
            $table->unsignedBigInteger('blockable_id')->nullable(false)->change();
            $table->string('blockable_type')->nullable(false)->change();
            
            // Drop the old lesson_id column
            $table->dropForeign(['lesson_id']); // Assuming there is a foreign key constraint
            $table->dropColumn('lesson_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('content_blocks', function (Blueprint $table) {
            $table->foreignId('lesson_id')->nullable()->constrained()->onDelete('cascade');
        });

        \Illuminate\Support\Facades\DB::table('content_blocks')->where('blockable_type', 'App\\Models\\Lesson')->update([
            'lesson_id' => \Illuminate\Support\Facades\DB::raw('blockable_id'),
        ]);

        Schema::table('content_blocks', function (Blueprint $table) {
            $table->dropColumn(['blockable_id', 'blockable_type']);
        });
    }
};
