<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('diem_danh', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tai_khoan_id')->constrained('tai_khoan')->onDelete('cascade');
            $table->date('ngay'); // Ngày điểm danh (duy nhất mỗi ngày/người)
            $table->time('gio_vao')->nullable();
            $table->time('gio_ra')->nullable();
            $table->string('trang_thai')->default('Dung_gio'); // Dung_gio, Di_muon
            $table->text('ghi_chu')->nullable();
            $table->timestamps();

            // Ràng buộc để một người chỉ có 1 bản ghi mỗi ngày
            $table->unique(['tai_khoan_id', 'ngay']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('diem_danh');
    }
};