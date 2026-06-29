<?php

namespace App\Models;

// QUAN TRỌNG: Phải dùng Authenticatable thay vì Model
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class TaiKhoan extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $table = 'tai_khoan';

    protected $fillable = [
        'username', 
        'password', 
        'email', 
        'vai_tro_id',
        'trang_thai'
    ];

    /**
     * Tự động ẩn mật khẩu khi trả về JSON cho React
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Laravel mặc định tìm cột 'password'. 
     * Nếu cột trong DB của bạn là 'password' thì hàm này không bắt buộc, 
     * nhưng viết vào cho chắc chắn cũng tốt.
     */
    public function getAuthPassword()
    {
        return $this->password;
    }

    // Quan hệ với Vai Trò
    public function vaiTro() 
    {
        return $this->belongsTo(VaiTro::class, 'vai_tro_id');
    }

    // Quan hệ với Nhân Sự
    public function nhan_su()
    {
        return $this->hasOne(NhanSu::class, 'tai_khoan_id');
    }
    public function datLiches()
    {
        return $this->hasMany(DatLich::class, 'tai_khoan_id', 'id');
    }
    /**
     * Hàm hỗ trợ lấy nhanh danh sách quyền (Dùng trong Middleware)
     * Giúp code sạch hơn khi gọi $user->getPermissions()
     */
    public function getPermissions()
    {
        // Trả về mảng tên các quyền
        return $this->vaiTro && $this->vaiTro->quyens 
            ? $this->vaiTro->quyens->pluck('ten_quyen')->toArray() 
            : [];
    }
    public function HoSoCaNhan()
    {
        return $this->hasOne(HoSoCaNhan::class, 'tai_khoan_id');
    }
}