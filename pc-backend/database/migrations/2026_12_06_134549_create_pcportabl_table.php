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
        Schema::create('pcportabl', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->string('discription');
            $table->string('prix');
            $table->string('cpu');
            $table->string('gpu');
            $table->string('ram');
            $table->string('ssd');
            $table->string('ecran');
            $table->string("image");
            $table->string('batries');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pcportabl');
    }
};
