<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lich_su_rang', function (Blueprint $table) {
            $table->id();
            $table->foreignId('benh_nhan_id')->constrained('benh_nhan')->onDelete('cascade');
            $table->foreignId('kham_benh_id')->constrained('kham_benh')->onDelete('cascade');
            
            // Cột nối với bảng chi_dinh
            $table->foreignId('chi_dinh_id')->nullable()->constrained('chi_dinh')->onDelete('set null');
            
            $table->string('so_rang', 10); // Ví dụ: 36, 47
            $table->text('benh_ly')->nullable(); // Sâu men, viêm tủy...
            $table->text('phuong_phap')->nullable(); // Nhổ răng, trám răng...
            
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lich_su_rang');
    }
};