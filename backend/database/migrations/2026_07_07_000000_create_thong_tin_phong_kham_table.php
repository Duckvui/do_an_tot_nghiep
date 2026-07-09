<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('thong_tin_phong_kham', function (Blueprint $table) {
            $table->id();
            $table->string('ten_phong_kham')->default('Nha Khoa DV');
            $table->text('gioi_thieu')->nullable();
            $table->string('dia_chi')->nullable();
            $table->string('so_dien_thoai', 20)->nullable();
            $table->string('email')->nullable();
            $table->string('gio_lam_viec')->nullable();
            $table->string('website')->nullable();
            $table->string('facebook')->nullable();
            $table->boolean('trang_thai')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('thong_tin_phong_kham');
    }
};
