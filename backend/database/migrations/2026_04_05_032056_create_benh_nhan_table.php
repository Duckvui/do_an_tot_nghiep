<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
        public function up()
    {
        Schema::create('benh_nhan', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('tai_khoan_id')->nullable(); // có thể null
            $table->string('ho_ten');
            $table->date('ngay_sinh')->nullable();
            $table->string('gioi_tinh')->nullable();
            $table->string('so_dien_thoai')->nullable();
            $table->text('dia_chi')->nullable();
            $table->timestamps();

            $table->foreign('tai_khoan_id')
                ->references('id')
                ->on('tai_khoan')
                ->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('benh_nhan');
    }
};
