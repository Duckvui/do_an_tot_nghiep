<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quys', function (Blueprint $table) {

            $table->id();

            // =========================
            // THÔNG TIN QUỸ
            // =========================

            $table->string('ten_quy');

            $table->decimal(
                'so_du_hien_tai',
                12,
                2
            )->default(0);

            $table->enum(
                'trang_thai',
                [
                    'Hoat_dong',
                    'Tam_khoa'
                ]
            )->default('Hoat_dong');

            $table->text('ghi_chu')
                ->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quys');
    }
};