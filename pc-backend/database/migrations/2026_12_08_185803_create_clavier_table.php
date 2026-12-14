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
        Schema::create('clavier', function (Blueprint $table) {
            $table->id();
            $table->string("titre");
            $table->string("type");
            $table->string("switch");
            $table->string("taille");
            $table->string("rgb");
            $table->string("connection");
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
        Schema::dropIfExists('clavier');
    }
};
