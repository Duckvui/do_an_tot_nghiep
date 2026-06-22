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
        Schema::create('chi_tiet_don_thuoc', function (Blueprint $table) {

    $table->id();

    $table->unsignedBigInteger('don_thuoc_id');

    $table->unsignedBigInteger('thuoc_id');

    $table->integer('so_luong');

    $table->string('lieu_dung')->nullable();

    $table->timestamps();

    $table->foreign('don_thuoc_id')
        ->references('id')
        ->on('don_thuoc')
        ->onDelete('cascade');

    $table->foreign('thuoc_id')
        ->references('id')
        ->on('thuoc')
        ->onDelete('cascade');
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('chi_tiet_don_thuoc');
    }
};
