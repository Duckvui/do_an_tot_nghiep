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
        Schema::create('tai_khoan', function (Blueprint $table) {
        $table->id();
        $table->string('username', 50)->unique();
        $table->string('password');
        $table->string('email', 100)->unique();
        $table->unsignedBigInteger('vai_tro_id');
         $table->enum('trang_thai', [
        'hoat_dong',
        'vo_hieu_hoa'
        ])->default('hoat_dong');
        $table->timestamps();

        $table->foreign('vai_tro_id')
            ->references('id')->on('vai_tro')
            ->onDelete('cascade');
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tai_khoan');
    }
};
