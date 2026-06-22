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
    Schema::create('tiep_don', function (Blueprint $table) {
        $table->id();

        // Các khóa ngoại liên kết (Giữ nguyên của bạn)
        $table->foreignId('benh_nhan_id')->constrained('benh_nhan')->cascadeOnDelete();
        $table->foreignId('bac_si_id')->constrained('bac_si')->cascadeOnDelete();
        $table->foreignId('dich_vu_id')->constrained('dich_vu')->cascadeOnDelete();
        $table->foreignId('phong_id')->nullable()->constrained('phong_khams')->onDelete('set null');

        // --- THÊM CÁC TRƯỜNG MỚI DƯỚI ĐÂY ---
        
        // 1. Giờ hẹn: Dùng để chèn hàng (Ví dụ: 08:30:00). Khách vãng lai để NULL.
        $table->time('gio_hen')->nullable(); 

        // 2. Loại tiếp đón: Để phân biệt quyền ưu tiên
        $table->enum('loai_tiep_don', ['vang_lai', 'dat_lich'])->default('vang_lai');

        // 3. Số thứ tự: Số thực tế in trên phiếu (Reset theo ngày)
        $table->integer('stt')->nullable();

        // --- HẾT PHẦN THÊM MỚI ---

        $table->string('trang_thai')->default('cho_kham'); 
        $table->dateTime('thoi_gian')->nullable();
        $table->timestamps();

        // Index để query theo ngày và trạng thái nhanh hơn
        $table->index(['created_at', 'trang_thai']);
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tiep_don');
    }
};