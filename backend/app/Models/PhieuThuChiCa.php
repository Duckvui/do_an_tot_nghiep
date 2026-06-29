<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PhieuThuChiCa extends Model
{
    use HasFactory;

    protected $table = 'phieu_thu_chi_ca';

    protected $fillable = [
        'ca_id',
        'loai_phieu',
        'so_tien',
        'ly_do',
    ];

    protected $casts = [
        'so_tien' => 'decimal:2',
    ];

    /**
     * Mối quan hệ: Phiếu thu/chi này phải thuộc về một Ca làm việc cụ thể
     */
    public function caLamViec(): BelongsTo
    {
        return $this->belongsTo(CaLamViecTienMat::class, 'ca_id');
    }
}