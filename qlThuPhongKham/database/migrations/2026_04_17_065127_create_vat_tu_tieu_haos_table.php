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
    Schema::create('vat_tu_tieu_hao', function (Blueprint $table) {
        $table->id();
        
        // CHỈ GIỮ LẠI DÒNG NÀY CHO PHÒNG
        $table->foreignId('phong_id')->constrained('phong_khams')->onDelete('cascade');
        
        // KHÔNG ĐƯỢC CÒN DÒNG NÀO CÓ CHỮ 'kham_benh_id' Ở ĐÂY
        
        $table->decimal('tong_chi_phi_tieu_hao', 15, 2)->default(0);
        $table->dateTime('ngay_xuat');
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vat_tu_tieu_haos');
    }
};
