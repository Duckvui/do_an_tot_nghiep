<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('nguoi_dung_thong_baos', function (Blueprint $table) {

            $table->id();

            $table->foreignId('tai_khoan_id')
                ->constrained('tai_khoan')
                ->cascadeOnDelete();

            $table->foreignId('thong_bao_id')
                ->constrained('thong_baos')
                ->cascadeOnDelete();

            $table->boolean('da_doc')
                ->default(false);

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists(
            'nguoi_dung_thong_baos'
        );
    }
};