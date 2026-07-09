<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ThongTinPhongKham extends Model
{
    use HasFactory;

    protected $table = 'thong_tin_phong_kham';

    protected $fillable = [
        'ten_phong_kham',
        'gioi_thieu',
        'dia_chi',
        'so_dien_thoai',
        'email',
        'gio_lam_viec',
        'website',
        'facebook',
        'trang_thai',
    ];
}
