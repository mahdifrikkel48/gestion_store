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
        Schema::create('pc', function (Blueprint $table) {
            $table->id();
            $table->string('cpu');
            $table->string('gpu');
            $table->string('ram');
            $table->string('rom');
            $table->string('psu');
            $table->string('cartemere');
            $table->string('biotier');
            $table->string('title');
            $table->string('prise');
            $table->string("image");
            $table->string('discription');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pc');
    }
};
