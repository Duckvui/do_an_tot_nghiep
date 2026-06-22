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
        Schema::create('bac_si_dich_vu', function (Blueprint $table) {
            $table->unsignedBigInteger('bac_si_id');
            $table->unsignedBigInteger('dich_vu_id');

            $table->primary(['bac_si_id', 'dich_vu_id']);

            $table->foreign('bac_si_id')
                ->references('id')
                ->on('bac_si')
                ->onDelete('cascade');

            $table->foreign('dich_vu_id')
                ->references('id')
                ->on('dich_vu')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bac_si_dich_vu');
    }
};
