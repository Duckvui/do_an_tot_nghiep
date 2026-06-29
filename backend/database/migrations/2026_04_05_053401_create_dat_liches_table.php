<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('dat_liches', function (Blueprint $table) {

            $table->id();

            // =====================================
            // TÀI KHOẢN ĐẶT ONLINE
            // =====================================

            $table->foreignId('tai_khoan_id')

                ->nullable()

                ->constrained('tai_khoan')

                ->onDelete('cascade');

            // =====================================
            // BỆNH NHÂN THẬT
            // =====================================

            $table->foreignId('benh_nhan_id')

                ->nullable()

                ->constrained('benh_nhan')

                ->onDelete('cascade');

            // =====================================
            // BÁC SĨ
            // =====================================

            $table->foreignId('bac_si_id')

                ->nullable()

                ->constrained('bac_si')

                ->onDelete('set null');

            // =====================================
            // DỊCH VỤ
            // =====================================

            $table->foreignId('dich_vu_id')

                ->nullable()

                ->constrained('dich_vu')

                ->onDelete('set null');

            // =====================================
            // PHÒNG KHÁM
            // =====================================

            $table->foreignId('phong_id')

                ->nullable()

                ->constrained('phong_khams')

                ->onDelete('set null');

            // =====================================
            // KHÁM BỆNH CŨ
            // =====================================

            $table->foreignId('kham_benh_id')

                ->nullable()

                ->constrained('kham_benh')

                ->onDelete('set null');

            // =====================================
            // NGÀY GIỜ
            // =====================================

            $table->date('ngay_hen');

            $table->time('gio_hen');

            // =====================================
            // LOẠI
            // =====================================

            $table->string('loai_dat_lich')

                ->default('kham_moi');

            // =====================================
            // TRẠNG THÁI
            // =====================================

            $table->string('tinh_trang')

                ->default('cho_xac_nhan');

            // =====================================
            // GHI CHÚ
            // =====================================

            $table->text('ghi_chu')

                ->nullable();

            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('dat_liches');
    }
};