<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VaiTro extends Model
{
    protected $table = 'vai_tro';
    
    protected $fillable = ['ten_vai_tro'];

    // Đổi từ quyen -> quyens
    public function quyens()
    {
        return $this->belongsToMany(Quyen::class, 'vai_tro_quyen', 'vai_tro_id', 'quyen_id');
    }

    public function tai_khoans()
    {
        return $this->hasMany(TaiKhoan::class, 'vai_tro_id');
    }
}