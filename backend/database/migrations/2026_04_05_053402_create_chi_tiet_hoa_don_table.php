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
  Schema::create('hoa_dons', function (Blueprint $table) {
        $table->id();
        // Giả sử có liên kết với lịch khám hoặc bệnh nhân
        $table->foreignId('dat_lich_id')->constrained('dat_liches'); 
        $table->decimal('tong_tien', 15, 2);
        $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('chi_tiet_hoa_don');
    }
};
