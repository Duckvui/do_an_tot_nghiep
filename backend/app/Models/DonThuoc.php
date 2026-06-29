<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\KhamBenh;
class DonThuoc extends Model
{
    protected $table = 'don_thuoc';
    protected $guarded = []; // Mở hết cho nhanh cũng được
    public function khamBenh() {
    return $this->belongsTo(KhamBenh::class, 'kham_benh_id');
}

public function chiTiets()
{
    return $this->hasMany(ChiTietDonThuoc::class, 'don_thuoc_id');
}
public function thuoc()
    {
        return $this->belongsTo(Thuoc::class, 'thuoc_id', 'id');
    }

    public function chiTietDonThuoc()
    {
        return $this->hasMany(
            ChiTietDonThuoc::class,
            'don_thuoc_id'
        );
    }
}
