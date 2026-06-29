<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('giao_dich_quys', function (Blueprint $table) {

            $table->id();

            // =========================
            // QUỸ
            // =========================

            $table->foreignId('quy_id')
                ->constrained('quys')
                ->cascadeOnDelete();

            // =========================
            // NHÂN VIÊN
            // =========================

            $table->foreignId('tai_khoan_id')
                ->constrained('tai_khoan')
                ->cascadeOnDelete();

            // =========================
            // CA LÀM VIỆC
            // =========================

            $table->foreignId('ca_lam_viec_id')
                ->nullable()
                ->constrained('ca_lam_viec_tien_mat')
                ->nullOnDelete();

            // =========================
            // LOẠI GIAO DỊCH
            // =========================

            $table->enum('loai', [

                'Nap_quy',

                'Rut_quy',

                'Thanh_toan',

                'Hoan_tien',

                'Chi_tieu',

                'Mo_ca',

                'Chot_ca',

                'Dieu_chinh',
                'chi_ngoai',
                'chi',
                'thu',
                'thu_tien_mat',
            ]);

            // =========================
            // SỐ TIỀN
            // =========================

            $table->decimal(
                'so_tien',
                12,
                2
            );

            // =========================
            // SỐ DƯ SAU GD
            // =========================

            $table->decimal(
                'so_du_sau_giao_dich',
                12,
                2
            );

            // =========================
            // NỘI DUNG
            // =========================

            $table->text('noi_dung')
                ->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists(
            'giao_dich_quys'
        );
    }
};