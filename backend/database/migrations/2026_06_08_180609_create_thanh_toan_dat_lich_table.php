<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('thanh_toan_dat_lich', function (Blueprint $table) {

            $table->id();

            // Lịch hẹn
            $table->foreignId('dat_lich_id')
                ->constrained('dat_liches')
                ->cascadeOnDelete();

            // Ví thanh toán
            $table->foreignId('vi_tien_id')
                ->nullable()
                ->constrained('vi_tien')
                ->nullOnDelete();

            // Thông tin thanh toán
            $table->decimal('so_tien', 15, 2);

            $table->string('hinh_thuc_thanh_toan')
                ->default('vi');

            $table->string('trang_thai')
                ->default('da_thanh_toan');
            // da_thanh_toan | da_hoan_tien

            $table->string('ma_giao_dich')
                ->nullable();

            $table->text('ghi_chu')
                ->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('thanh_toan_dat_lich');
    }
};