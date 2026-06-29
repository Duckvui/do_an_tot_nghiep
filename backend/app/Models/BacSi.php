<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BacSi extends Model
{
    protected $table = 'bac_si'; 
    
    protected $guarded = [];
        public function taiKhoan()
    {
        return $this->belongsTo(TaiKhoan::class);
    }

    public function dichVus()
    {
        return $this->belongsToMany(DichVu::class, 'bac_si_dich_vu');
    }
    public function tiepDons()
    {
        return $this->hasMany(TiepDon::class);
    }
    public function datLiches()
    {
        return $this->hasMany(DatLich::class, 'bac_si_id', 'id');
    }
}
