<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run migrations.
     */
    public function up(): void
    {
        Schema::create('giao_dich_vi', function (Blueprint $table) {

            $table->id();

            $table->unsignedBigInteger(
                'vi_tien_id'
            );

            $table->decimal(
                'so_tien',
                15,
                2
            );

            // LOẠI GIAO DỊCH
            $table->enum('loai', [
                'nap',
                'rut',
                'hoan_tien',
                'thanh_toan',
                'thanh_toan_dich_vu'
            ]);

            // TRẠNG THÁI
            $table->enum(
                'trang_thai',
                [
                    'cho_xac_nhan',
                    'thanh_cong',
                    'that_bai',
                ]
            )->default(
                'cho_xac_nhan'
            );

            // MÃ GIAO DỊCH
            $table->string(
                'ma_giao_dich'
            )->nullable();

            // MOMO / VNPAY / BANKING
            $table->string(
                'cong_thanh_toan'
            )->nullable();

            // NỘI DUNG
            $table->text(
                'noi_dung'
            )->nullable();

            $table->timestamps();

            // FOREIGN KEY
            $table->foreign('vi_tien_id')
                ->references('id')
                ->on('vi_tien')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists(
            'giao_dich_vi'
        );
    }
};