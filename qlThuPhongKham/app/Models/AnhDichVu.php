<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AnhDichVu extends Model
{
    protected $table = 'anh_dich_vu';

    protected $fillable = [

        'dich_vu_id',
        'hinh_anh'
    ];

    public function dichVu()
    {
        return $this->belongsTo(
            DichVu::class,
            'dich_vu_id'
        );
    }
}