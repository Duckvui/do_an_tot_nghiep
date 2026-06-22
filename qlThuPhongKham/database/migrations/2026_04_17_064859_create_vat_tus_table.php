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
        Schema::create('vat_tu', function (Blueprint $table) {
            $table->id();
            $table->string('ten_vat_tu');
            $table->string('don_vi_tinh'); 
            $table->integer('so_luong_ton')->default(0);
            $table->decimal('gia_von_nhap', 15, 2);
            $table->boolean('trang_thai')->default(1);// 1: Hoạt động, 0: Ngừng sử dụng
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vat_tus');
    }
};
