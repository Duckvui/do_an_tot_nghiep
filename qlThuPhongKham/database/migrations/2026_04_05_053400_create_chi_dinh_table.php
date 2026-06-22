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
    Schema::create('chi_dinh', function (Blueprint $table) {
        $table->id();

        // Link tới phiếu khám (Bác sĩ khám chỉ định)
        $table->foreignId('kham_benh_id')
            ->constrained('kham_benh')
            ->cascadeOnDelete();

        // Link tới dịch vụ (Ví dụ: Nhổ răng khôn, Cắm Implant)
        $table->foreignId('dich_vu_id')
            ->constrained('dich_vu')
            ->cascadeOnDelete();

        // --- NHỮNG CỘT CẦN THÊM MỚI ---
        
        // 1. Chỉ định thực hiện tại phòng nào (Thường là phòng phẫu thuật)
        $table->foreignId('phong_id')->nullable()
            ->constrained('phong_khams')
            ->onDelete('set null');

        // 2. Bác sĩ thực hiện (Người trực tiếp mổ - Có thể khác bác sĩ khám)
        $table->foreignId('bac_si_thuc_hien_id')->nullable()
            ->constrained('bac_si')
            ->onDelete('set null');

        // ------------------------------

        $table->string('trang_thai')->default('cho_thuc_hien'); // cho_thuc_hien, dang_thuc_hien, da_thuc_hien
        $table->text('ket_qua')->nullable(); // Ghi chú chi tiết quá trình phẫu thuật vào đây

        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('chi_dinh');
    }
};
