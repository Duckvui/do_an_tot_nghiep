<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create(

            'lich_su_kho_thuoc',

            function (Blueprint $table) {

                $table->id();

                /**
                 * THUỐC
                 */

                $table->foreignId('thuoc_id')

                    ->constrained('thuoc')

                    ->onDelete('cascade');

                /**
                 * TRẠNG THÁI
                 *
                 * nhap_kho
                 * tieu_hao
                 * xuat_kho
                 */

                $table->string('trang_thai');

                /**
                 * SỐ LƯỢNG
                 */

                $table->integer(
                    'so_luong'
                )->default(0);

                /**
                 * GIÁ NHẬP
                 */

                $table->decimal(
                    'gia_nhap',
                    12,
                    2
                )->default(0);

                /**
                 * GIÁ XUẤT
                 */

                $table->decimal(
                    'gia_xuat',
                    12,
                    2
                )->default(0);

                /**
                 * GHI CHÚ
                 */

                $table->text('ghi_chu')

                    ->nullable();

                /**
                 * CREATED_AT
                 * UPDATED_AT
                 */

                $table->timestamps();
            }
        );
    }

    public function down(): void
    {
        Schema::dropIfExists(
            'lich_su_kho_thuoc'
        );
    }
};