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
        Schema::create('ecran', function (Blueprint $table) {
            $table->id();
         
            $table->string("resolution");
            $table->string("taille");
            $table->string("type");
            $table->string("marque");
            $table->string("model");
            $table->string("image");
            $table->string("prix");
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ecran');
    }
};
