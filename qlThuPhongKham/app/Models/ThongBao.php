<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ThongBao extends Model
{
    protected $fillable = [

        'tieu_de',

        'noi_dung',

        'loai',
    ];

    public function nguoiDungThongBaos()
    {
        return $this->hasMany(
            NguoiDungThongBao::class
        );
    }
}
