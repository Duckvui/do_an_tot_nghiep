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
        Schema::create('phong_khams', function (Blueprint $table) {
            $table->id();
            $table->string('ten_phong'); 
            $table->enum('loai_phong', ['kham', 'phau_thuat'])->default('kham');
            
            // --- Thêm kết nối với bác sĩ ở đây ---
            $table->foreignId('bac_si_id')
                  ->nullable() 
                  ->constrained('bac_si')
                  ->onDelete('set null'); 
            // ------------------------------------

            $table->boolean('trang_thai')->default(false)->comment('0: trống, 1: đang sử dụng');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('phong_khams');
    }
};