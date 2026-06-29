<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('phieu_thu_chi_ca', function (Blueprint $table) {
            $table->id();
            
            // Thuộc ca làm việc nào
            $table->foreignId('ca_id')->constrained('ca_lam_viec_tien_mat')->cascadeOnDelete();
            
            $table->enum('loai_phieu', ['thu_ngoai', 'chi_ngoai','thu','chi']);
            $table->decimal('so_tien', 12, 2)->default(0);
            $table->text('ly_do');
            
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('phieu_thu_chi_ca');
    }
};