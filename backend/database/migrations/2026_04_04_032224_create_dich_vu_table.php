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
        Schema::create('dich_vu', function (Blueprint $table) {
    $table->id();

    $table->string('ten_dich_vu');

    $table->enum('loai', [
        'Khám tổng quát',
        'Điều trị',
        'Thẩm mỹ'
    ]);

    $table->decimal('gia', 10, 2);

    $table->text('mo_ta')->nullable();

    $table->timestamps();
});
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('dich_vu');
    }
};
