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
        Schema::create('wiki_access_grants', function (Blueprint $table) {
            $table->id();
            // grantable_type (App\Models\WikiSpace or App\Models\WikiArticle)
            // grantable_id (ID of Space or Article)
            $table->morphs('grantable');
            
            // assignee_type (App\Models\Role, App\Models\User, App\Models\Company)
            // assignee_id (ID of Role, User, or Company)
            $table->morphs('assignee');
            
            $table->timestamps();
            
            // A specific assignee shouldn't have duplicate grants for the exact same resource
            $table->unique([
                'grantable_type', 'grantable_id',
                'assignee_type', 'assignee_id'
            ], 'wiki_access_grants_unique');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('wiki_access_grants');
    }
};
