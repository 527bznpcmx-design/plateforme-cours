<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('cours', function (Blueprint $table) {
            $table->string('titre');
            $table->string('description')->nullable();
            $table->unsignedBigInteger('professeur_id');

            $table->foreign('professeur_id')
                  ->references('id')
                  ->on('professeurs')
                  ->onDelete('cascade');
        });
    }

    public function down()
    {
        Schema::table('cours', function (Blueprint $table) {
            $table->dropForeign(['professeur_id']);
            $table->dropColumn(['titre', 'description', 'professeur_id']);
        });
    }
};

