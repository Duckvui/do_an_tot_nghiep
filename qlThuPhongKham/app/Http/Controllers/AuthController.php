<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\TaiKhoan;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
   public function login(Request $request)
    {
        try {
            $user = TaiKhoan::with('vaiTro.quyens')
                ->where('username', $request->username)
                ->first();

            if (!$user) {
                return response()->json([
                    'message' => 'Sai tài khoản hoặc mật khẩu'
                ], 401);
            }

            // CHECK TÀI KHOẢN BỊ VÔ HIỆU HÓA
            if ($user->trang_thai === 'vo_hieu_hoa') {
                return response()->json([
                    'message' => 'Tài khoản đã bị vô hiệu hóa'
                ], 403);
            }

            if (!Hash::check(
                $request->password,
                $user->password
            )) {
                return response()->json([
                    'message' => 'Sai tài khoản hoặc mật khẩu'
                ], 401);
            }

            $token = $user->createToken('api-token')->plainTextToken;

            return response()->json([
                'message' => 'Đăng nhập thành công',
                'token' => $token,
                'user' => [
                    'id' => $user->id,
                    'username' => $user->username,
                    'vai_tro' => $user->vaiTro?->ten_vai_tro ?? 'Chưa có vai trò'
                ],
                'permissions' => $user->vaiTro?->quyens
                    ->pluck('ten_quyen')
                    ->toArray() ?? []
            ]);

        } catch (\Exception $e) {

            return response()->json([
                'message' => 'Lỗi Server: ' . $e->getMessage()
            ], 500);
        }
    }
}