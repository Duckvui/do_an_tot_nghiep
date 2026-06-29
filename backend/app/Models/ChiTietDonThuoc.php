<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChiTietDonThuoc extends Model
{
    protected $table = 'chi_tiet_don_thuoc';
    public $timestamps = false;

    protected $fillable = ['don_thuoc_id','thuoc_id','so_luong','lieu_dung'];

    public function thuoc(){
        return $this->belongsTo(Thuoc::class);
    }
}