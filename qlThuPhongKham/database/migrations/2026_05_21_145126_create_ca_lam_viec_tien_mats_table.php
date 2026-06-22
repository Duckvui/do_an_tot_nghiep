<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ca_lam_viec_tien_mat', function (Blueprint $table) {
            $table->id();
            
            // Liên kết tới nhân viên trực ca (bảng tai_khoan)
            $table->foreignId('tai_khoan_id')->constrained('tai_khoan')->restrictOnDelete();
            
            // Liên kết tới lượt điểm danh (bảng diem_danh) để xử lý tự động khi check-in
            $table->foreignId('diem_danh_id')->nullable()->constrained('diem_danh')->nullOnDelete();
            $table->foreignId('quy_id') ->nullable() ->constrained('quys') ->nullOnDelete();
            $table->string('trang_thai', 50)->default('dang_mo'); // dang_mo | da_chot
            $table->timestamp('thoi_diem_mo')->nullable();
            $table->timestamp('thoi_diem_chot')->nullable();
            
            // Tính toán dòng tiền hệ thống
            $table->decimal('tien_dau_ca', 12, 2)->default(0);
            $table->decimal('tong_tien_mat_thu', 12, 2)->default(0); // Thực thu từ hóa đơn (Khách đưa - Trả lại)
            $table->decimal('tong_tien_mat_chi', 12, 2)->default(0); // Chi ngoài hoặc rút nộp cho chủ
            $table->decimal('tien_ly_thuyet', 12, 2)->default(0);    // Tự động = Đầu ca + Thu - Chi
            
            // Kiểm quỹ cuối ca
            $table->decimal('tien_thuc_te', 12, 2)->nullable();
            $table->decimal('chenh_lech', 12, 2)->nullable();
            $table->text('ghi_chu')->nullable();
            
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ca_lam_viec_tien_mat');
    }
};