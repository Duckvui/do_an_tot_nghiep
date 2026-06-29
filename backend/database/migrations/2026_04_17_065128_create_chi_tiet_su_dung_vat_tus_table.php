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
        Schema::create('chi_tiet_tieu_hao', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('tieu_hao_id');
            $table->unsignedBigInteger('vat_tu_id');
            $table->integer('so_luong');
            $table->decimal('don_gia_luc_xuat', 15, 2); // Lưu giá để sau này xem lại không bị sai
            $table->decimal('thanh_tien', 15, 2);
            $table->timestamps();

            $table->foreign('tieu_hao_id')->references('id')->on('vat_tu_tieu_hao')->onDelete('cascade');
            $table->foreign('vat_tu_id')->references('id')->on('vat_tu')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('chi_tiet_su_dung_vat_tus');
    }
};
