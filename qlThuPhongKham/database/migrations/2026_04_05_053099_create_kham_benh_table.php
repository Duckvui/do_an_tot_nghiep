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
        Schema::create('kham_benh', function (Blueprint $table) {
        $table->id();
        $table->foreignId('tiep_don_id')
            ->constrained('tiep_don')
            ->cascadeOnDelete();
        $table->foreignId('bac_si_id')
            ->constrained('bac_si')
            ->cascadeOnDelete();
        $table->text('trieu_chung')->nullable();
        $table->text('ket_luan')->nullable();
        $table->string('trang_thai')->default('dang_kham');

        $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('kham_benh');
    }
};
