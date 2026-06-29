<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Quyen extends Model
{
    protected $table = 'quyen';
    protected $fillable = ['ten_quyen', 'mo_ta']; // SQL của bạn là mo_ta, không phải ma_quyen

    public function vai_tros()
    {
        // belongsToMany(Model_Dich, Bang_Trung_Gian, Khoa_Ngoai_Model_Nay, Khoa_Ngoai_Model_Kia)
        return $this->belongsToMany(VaiTro::class, 'vai_tro_quyen', 'quyen_id', 'vai_tro_id');
    }
}