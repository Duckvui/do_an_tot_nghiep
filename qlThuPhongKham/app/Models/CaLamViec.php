<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CaLamViec extends Model
{
    protected $table = 'ca_lam_viecs';

    protected $fillable = [

        'ten_ca',
        'gio_bat_dau',
        'gio_ket_thuc'
    ];

    public function lichLamViecs()
    {
        return $this->hasMany(
            LichLamViec::class,
            'ca_lam_viec_id'
        );
    }
}