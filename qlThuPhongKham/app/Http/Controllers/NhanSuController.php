<?php

namespace App\Http\Controllers;

use App\Models\NhanSu;
use App\Models\TaiKhoan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class NhanSuController extends Controller
{
    /**
     * LẤY DANH SÁCH NHÂN SỰ
     */
    public function index()
    {
        // Sử dụng camelCase: taiKhoan.vaiTro
        $dsNhanSu = NhanSu::with(['taiKhoan.vaiTro'])->get();
        return response()->json($dsNhanSu);
    }

    /**
     * THÊM MỚI NHÂN SỰ + TẠO TÀI KHOẢN
     */
    public function store(Request $request)
    {
        return DB::transaction(function () use ($request) {
            // 1. Tự sinh Username (slug từ họ tên + số ngẫu nhiên)
            $username = Str::slug($request->ho_ten, '') . rand(10, 99);

            // 2. Tạo tài khoản đăng nhập
            $taiKhoan = TaiKhoan::create([
                'username'   => $username,
                'password'   => Hash::make('123456'), // Mật khẩu mặc định
                'email'      => $username . '@clinic.com',
                'vai_tro_id' => $request->vai_tro_id, // Nhận từ React
            ]);

            // 3. Tạo hồ sơ nhân sự liên kết với tài khoản vừa tạo
            $nhanSu = NhanSu::create([
                'tai_khoan_id' => $taiKhoan->id,
                'ho_ten'       => $request->ho_ten,
                'nam_sinh'     => $request->nam_sinh,
                'so_dien_thoai'=> $request->so_dien_thoai,
                'que_quan'     => $request->que_quan,
                'dai_hoc'      => $request->dai_hoc,
                'chuyen_mon'   => $request->chuyen_mon,
                'kinh_nghiem'  => $request->kinh_nghiem,
                'ngay_vao_lam' => now(),
            ]);

            // Trả về dữ liệu nhân sự kèm tài khoản và vai trò để React cập nhật UI
            return response()->json($nhanSu->load(['taiKhoan.vaiTro']), 201);
        });
    }

    /**
     * CHI TIẾT NHÂN SỰ
     */
    public function show($id)
    {
        try {
            // Sử dụng camelCase đồng nhất: taiKhoan.vaiTro
            $nhanSu = NhanSu::with(['taiKhoan.vaiTro'])->find($id);

            if (!$nhanSu) {
                return response()->json(['message' => 'Không tìm thấy nhân sự này!'], 404);
            }

            return response()->json($nhanSu);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Lỗi hệ thống: ' . $e->getMessage() 
            ], 500);
        }
    }

    /**
     * CẬP NHẬT NHÂN SỰ
     */
    public function update(Request $request, $id)
    {
        $nhanSu = NhanSu::findOrFail($id);
        
        // Cập nhật thông tin nhân sự
        $nhanSu->update($request->all());

        // Nếu có cập nhật vai_tro_id ở phía tài khoản
        if ($request->has('vai_tro_id')) {
            $nhanSu->taiKhoan->update([
                'vai_tro_id' => $request->vai_tro_id
            ]);
        }

        return response()->json($nhanSu->load(['taiKhoan.vaiTro']));
    }

    /**
     * XÓA NHÂN SỰ
     */
    public function destroy($id)
    {
        $nhanSu = NhanSu::findOrFail($id);
        
        // Lưu ý: Nếu DB đã đặt On Delete Cascade thì Tài khoản sẽ tự mất
        $nhanSu->delete();
        
        return response()->json(['message' => 'Đã xóa nhân sự thành công']);
    }
    public function getDoctors()
{
    $doctors = DB::table('nhan_su')
        ->join(
            'tai_khoan',
            'nhan_su.tai_khoan_id',
            '=',
            'tai_khoan.id'
        )
        ->join(
            'vai_tro',
            'tai_khoan.vai_tro_id',
            '=',
            'vai_tro.id'
        )
        ->leftJoin(
            'ho_so_ca_nhan',
            'tai_khoan.id',
            '=',
            'ho_so_ca_nhan.tai_khoan_id'
        )
        ->where('vai_tro.ten_vai_tro', 'bac_si')
        ->select(
            'nhan_su.id',
            'nhan_su.ho_ten',
            'nhan_su.chuyen_mon',
            'nhan_su.kinh_nghiem',
            'nhan_su.dai_hoc',
            'nhan_su.so_dien_thoai',
            'ho_so_ca_nhan.avatar',
            'ho_so_ca_nhan.gioi_tinh'
        )
        ->get();

    return response()->json($doctors);
}
}