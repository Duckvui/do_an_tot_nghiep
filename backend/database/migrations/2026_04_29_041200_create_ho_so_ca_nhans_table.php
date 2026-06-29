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
        Schema::create('ho_so_ca_nhan', function (Blueprint $table) {
        $table->id();
        $table->foreignId('tai_khoan_id')->constrained('tai_khoan')->onDelete('cascade');
        $table->string('ho_ten');
        $table->string('avatar')->nullable();
        $table->string('so_dien_thoai')->nullable();
        $table->date('ngay_sinh')->nullable();
        $table->enum('gioi_tinh', ['Nam', 'Nữ', 'Khác'])->nullable();
        $table->text('dia_chi')->nullable();
        $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ho_so_ca_nhans');
    }
};
