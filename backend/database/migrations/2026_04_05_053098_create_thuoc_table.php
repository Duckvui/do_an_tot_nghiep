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
        Schema::create('thuoc', function (Blueprint $table) {
        $table->id();
        $table->string('ten_thuoc');
        $table->decimal('gia', 10, 2);
        $table->string('don_vi');
        $table->integer('so_luong_ton')->default(0);
        $table->boolean('trang_thai')->default(1);
        $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('thuoc');
    }
};
