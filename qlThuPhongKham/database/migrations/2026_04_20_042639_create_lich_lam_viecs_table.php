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
        // ================================
// lich_lam_viecs
// ================================

    Schema::create('lich_lam_viecs', function (Blueprint $table) {

        $table->id();

        $table->foreignId('tai_khoan_id')
            ->constrained('tai_khoan')
            ->onDelete('cascade');

        $table->foreignId('phong_id')
            ->nullable()
            ->constrained('phong_khams')
            ->nullOnDelete();

        $table->foreignId('ca_lam_viec_id')
            ->constrained('ca_lam_viecs')
            ->onDelete('cascade');

        $table->date('ngay_lam');

        $table->enum('trang_thai', [
            'di_lam',
            'nghi',
            'nghi_phep'
        ])->default('di_lam');

        $table->text('ghi_chu')
            ->nullable();

        $table->timestamps();

        // chặn trùng ca
        $table->unique([
            'tai_khoan_id',
            'ca_lam_viec_id',
            'ngay_lam'
        ]);
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('lich_lam_viecs');
    }
};
