<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ViTien extends Model
{
    use HasFactory;

    protected $table = 'vi_tien';

    protected $fillable = [

        'tai_khoan_id',
        'so_du',
    ];

    // =========================
    // RELATION
    // =========================

    public function taiKhoan()
    {
        return $this->belongsTo(
            TaiKhoan::class,
            'tai_khoan_id'
        );
    }

    public function giaoDich()
    {
        return $this->hasMany(
            GiaoDichVi::class,
            'vi_tien_id'
        );
    }
}