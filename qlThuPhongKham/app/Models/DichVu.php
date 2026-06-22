<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
class DichVu extends Model
{
    protected $table = 'dich_vu'; 
    use HasFactory;
    protected $fillable = [
        'ten_dich_vu',
        'loai',
        'gia',
        'mo_ta'
    ];
    public function bacSis()
    {
        return $this->belongsToMany(BacSi::class, 'bac_si_dich_vu');
    }

    public function tiepDons()
    {
        return $this->hasMany(TiepDon::class);
    }
    
public function datLiches()
    {
        return $this->hasMany(DatLich::class, 'dich_vu_id', 'id');
    }
    public function anhDichVu()
{
    return $this->hasMany(
        AnhDichVu::class,
        'dich_vu_id'
    );
}
}