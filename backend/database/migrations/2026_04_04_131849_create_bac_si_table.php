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
        Schema::create('bac_si', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('tai_khoan_id')->unique();
            $table->string('ho_ten');
            $table->string('chuyen_khoa');
            $table->string('so_dien_thoai')->nullable();
            $table->timestamps();

            $table->foreign('tai_khoan_id')
                ->references('id')
                ->on('tai_khoan')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bac_si');
    }
};
