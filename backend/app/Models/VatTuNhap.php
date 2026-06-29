<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class VatTuNhap extends Model
{
    use HasFactory;

    protected $table =
        'vat_tu_nhap';

    protected $fillable = [

        'vat_tu_id',

        'so_luong_nhap',

        'gia_nhap',

        'trang_thai',

        'ghi_chu',
    ];

    // =========================
    // RELATIONSHIP
    // =========================

    public function vatTu()
    {
        return $this->belongsTo(
            VatTu::class,
            'vat_tu_id'
        );
    }
}