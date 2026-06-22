<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Quy extends Model
{
    use HasFactory;

    protected $table = 'quys';

    protected $fillable = [

        'ten_quy',

        'so_du_hien_tai',

        'trang_thai',

        'ghi_chu'
    ];

    // =========================
    // CA LÀM VIỆC
    // =========================

    public function caLamViecs()
    {
        return $this->hasMany(
            CaLamViecTienMat::class,
            'quy_id'
        );
    }
}