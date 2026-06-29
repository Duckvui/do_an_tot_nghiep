<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('don_thuoc', function (Blueprint $table) {

            $table->id();

            $table->unsignedBigInteger('kham_benh_id');

            $table->unsignedBigInteger('bac_si_id');

            $table->text('ghi_chu')->nullable();

            $table->timestamps();

            $table->foreign('kham_benh_id')
                ->references('id')
                ->on('kham_benh')
                ->onDelete('cascade');

            $table->foreign('bac_si_id')
                ->references('id')
                ->on('bac_si')
                ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('don_thuoc');
    }
};