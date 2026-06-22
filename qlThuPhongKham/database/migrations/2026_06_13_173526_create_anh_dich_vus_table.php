<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('anh_dich_vu', function (Blueprint $table) {

            $table->id();

            $table->foreignId('dich_vu_id')
                ->constrained('dich_vu')
                ->onDelete('cascade');

            $table->string('hinh_anh');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('anh_dich_vu');
    }
};