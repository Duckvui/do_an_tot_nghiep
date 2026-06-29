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
        Schema::create('vat_tu_nhap', function (Blueprint $table) {

            $table->id();

            $table->unsignedBigInteger('vat_tu_id');

            $table->integer('so_luong_nhap');

            $table->decimal(
                'gia_nhap',
                15,
                2
            );

            $table->string('trang_thai')
                ->default('nhập');

            $table->string('ghi_chu')
                ->nullable();

            $table->timestamps();

            // =========================
            // FOREIGN KEY
            // =========================

            $table->foreign('vat_tu_id')
                ->references('id')
                ->on('vat_tu')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists(
            'vat_tu_nhap'
        );
    }
};