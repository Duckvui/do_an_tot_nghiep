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
        Schema::create('nhan_su', function (Blueprint $table) {
        $table->id();
        // Khóa ngoại liên kết bảng tài khoản
        $table->foreignId('tai_khoan_id')->constrained('tai_khoan')->onDelete('cascade');
        
        // Thông tin cá nhân & Hồ sơ chi tiết
        $table->string('ho_ten');
        $table->date('nam_sinh')->nullable();
        $table->string('so_dien_thoai', 15)->nullable();
        $table->string('que_quan')->nullable();
        $table->string('dai_hoc')->nullable();
        $table->string('chuyen_mon')->nullable(); 
        $table->text('kinh_nghiem')->nullable();
        $table->date('ngay_vao_lam')->nullable();
        $table->string('tinh_trang')->default('Đang làm việc'); 
        
        $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('nhan_sus');
    }
};
