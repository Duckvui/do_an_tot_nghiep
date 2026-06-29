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
        Schema::create('don_xin_nghis', function (Blueprint $table) {

            $table->id();

            $table->foreignId('tai_khoan_id')
                ->constrained('tai_khoan')
                ->cascadeOnDelete();

            $table->date('tu_ngay');

            $table->date('den_ngay');

            $table->text('ly_do');

            $table->enum('trang_thai', [

                'cho_duyet',
                'da_duyet',
                'tu_choi'

            ])->default('cho_duyet');

            $table->timestamps();
});

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('don_xin_nghis');
    }
};
