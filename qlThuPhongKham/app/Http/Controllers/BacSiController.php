<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\BacSi;
use App\Models\TaiKhoan;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
class BacSiController extends Controller
{
    // Lấy danh sách kèm thông tin tài khoản
 public function index()
{
    $bacSi = BacSi::with([
        'taiKhoan.hoSoCaNhan'
    ])->get();

    return response()->json($bacSi);
}

    // Thêm bác sĩ mới (Xử lý Transaction)
   public function store(Request $request)
    {
        // 1. Validate dữ liệu cơ bản
        $request->validate([
            'ho_ten' => 'required|string',
            'chuyen_khoa' => 'required',
            'so_dien_thoai' => 'required',
        ]);

        try {
            return DB::transaction(function () use ($request) {
                // 2. Tự động sinh Username từ họ tên (VD: Nguyễn Văn An -> nguyenvanan + số ngẫu nhiên)
                $unsignedName = Str::slug($request->ho_ten, ''); // Chuyển sang không dấu, viết liền
                $username = $unsignedName . rand(10, 99);
                
                // 3. Tự tạo tài khoản với mật khẩu mặc định
                $taiKhoan = TaiKhoan::create([
                    'username' => $username,
                    'password' => Hash::make('123456Abc'), // Mật khẩu mặc định
                    'email'    => $username . '@phongkham.com', // Email giả định nếu không nhập
                    'vai_tro_id' => 2, // ID vai trò Bác sĩ
                ]);

                // 4. Tạo bác sĩ gắn với tài khoản đó
                $bacSi = BacSi::create([
                    'tai_khoan_id'  => $taiKhoan->id,
                    'ho_ten'        => $request->ho_ten,
                    'chuyen_khoa'   => $request->chuyen_khoa,
                    'so_dien_thoai' => $request->so_dien_thoai,
                ]);

                return response()->json([
                    'message' => 'Tạo bác sĩ thành công!',
                    'account' => [
                        'username' => $username,
                        'password' => '123456Abc'
                    ],
                    'data' => $bacSi->load('taiKhoan')
                ], 201);
            });
        } catch (\Exception $e) {
            return response()->json(['message' => 'Lỗi hệ thống: ' . $e->getMessage()], 500);
        }
    }

    // Cập nhật thông tin bác sĩ
    public function update(Request $request, $id)
    {
        $bacSi = BacSi::findOrFail($id);
        
        $bacSi->update([
            'ho_ten'        => $request->ho_ten,
            'chuyen_khoa'   => $request->chuyen_khoa,
            'so_dien_thoai' => $request->so_dien_thoai,
        ]);

        return response()->json([
            'message' => 'Cập nhật thành công',
            'data' => $bacSi
        ]);
    }

    // Xóa bác sĩ (Tự động xóa tài khoản nhờ ON DELETE CASCADE trong SQL)
    public function destroy($id)
    {
        $bacSi = BacSi::findOrFail($id);
        
        // Tìm tài khoản liên quan
        $taiKhoan = TaiKhoan::find($bacSi->tai_khoan_id);
        
        // Xóa bác sĩ (Nếu DB chưa cấu hình CASCADE, ta xóa thủ công)
        $bacSi->delete();
        if($taiKhoan) $taiKhoan->delete();

        return response()->json(['message' => 'Đã xóa bác sĩ và tài khoản liên quan']);
    }
}