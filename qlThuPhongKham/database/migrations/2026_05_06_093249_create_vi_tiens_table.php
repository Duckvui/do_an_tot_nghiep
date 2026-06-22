<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run migrations.
     */
    public function up(): void
    {
        Schema::create('vi_tien', function (Blueprint $table) {

            $table->id();

            $table->unsignedBigInteger(
                'tai_khoan_id'
            );

            $table->decimal(
                'so_du',
                15,
                2
            )->default(0);

            $table->timestamps();

            $table->foreign('tai_khoan_id')
                ->references('id')
                ->on('tai_khoan')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vi_tien');
    }
};