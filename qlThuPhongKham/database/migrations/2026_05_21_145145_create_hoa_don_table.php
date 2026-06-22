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
        Schema::create('hoa_don', function (Blueprint $table) {
            $table->id();

            $table->foreignId('tiep_don_id')
                ->constrained('tiep_don')
                ->cascadeOnDelete();

            // 👇 THÊM MỚI: Liên kết hóa đơn với ca tiền mặt (Cho phép NULL nếu thanh toán bằng chuyển khoản hoặc chưa thanh toán)
            $table->foreignId('ca_id')
                ->nullable()
                ->constrained('ca_lam_viec_tien_mat')
                ->nullOnDelete();

            $table->decimal('tong_tien', 12, 2)->default(0);

            // 👇 THÊM MỚI: Số tiền khách đưa và tiền thối lại (mặc định bằng 0)
            $table->decimal('tien_khach_dua', 12, 2)->default(0);
            $table->decimal('tien_tra_lai', 12, 2)->default(0);

            $table->string('trang_thai')->default('chua_thanh_toan'); 
            // chua_thanh_toan | da_thanh_toan | huy

            // 👇 THÊM MỚI: Phương thức thanh toán (mặc định là tien_mat)
            $table->enum(
            'phuong_thuc_thanh_toan',
            [
                'tien_mat',
                'chuyen_khoan',
                'hon_hop'
            ]
        )->default('tien_mat');

            $table->timestamp('thoi_diem_thanh_toan')->nullable();

            $table->timestamps();

            // 👇 QUAN TRỌNG
            $table->unique('tiep_don_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('hoa_don');
    }
};