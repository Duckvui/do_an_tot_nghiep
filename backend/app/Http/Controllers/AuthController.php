<?php

namespace App\Http\Controllers;

use App\Models\TaiKhoan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $validated = $request->validate([
            'username' => [
                'required',
                'string',
                'max:100',
            ],
            'password' => [
                'required',
                'string',
                'max:255',
            ],
        ]);

        try {
            $user = TaiKhoan::with('vaiTro.quyens')
                ->where('username', $validated['username'])
                ->first();

            /*
             * Cố tình trả cùng một thông báo cho:
             * - Username không tồn tại
             * - Mật khẩu không đúng
             *
             * Tránh làm lộ username nào đang tồn tại.
             */
            if (
                !$user ||
                !Hash::check($validated['password'], $user->password)
            ) {
                return response()->json([
                    'message' => 'Sai tài khoản hoặc mật khẩu',
                ], 401);
            }

            /*
             * Chỉ kiểm tra trạng thái sau khi xác thực mật khẩu thành công.
             */
            if ($user->trang_thai === 'vo_hieu_hoa') {
                return response()->json([
                    'message' => 'Tài khoản đã bị vô hiệu hóa',
                ], 403);
            }

            /*
             * Dùng dòng này nếu chỉ cho phép một phiên đăng nhập.
             * Khi đăng nhập lại, các token cũ sẽ hết hiệu lực.
             */
            $user->tokens()->delete();

            $browserLogin = $request->routeIs('browser.login');
            if ($browserLogin) {
                Auth::guard('web')->login($user);
                $request->session()->regenerate();
            }
            $credentials = $browserLogin ? [] : [
                'token' => $user->createToken('mobile-token', ['*'], now()->addDays(7))->plainTextToken,
                'token_type' => 'Bearer',
            ];

            return response()->json([
                'message' => 'Đăng nhập thành công',

                ...$credentials,

                'user' => [
                    'id' => $user->id,
                    'username' => $user->username,
                    'vai_tro' => $user->vaiTro?->ten_vai_tro,
                ],

                'permissions' => $user->vaiTro?->quyens
                    ?->pluck('ten_quyen')
                    ->values()
                    ->toArray() ?? [],
            ]);

        } catch (\Throwable $e) {
            Log::error('Đăng nhập xảy ra lỗi', [
                'username' => $validated['username'],
                'exception' => $e,
            ]);

            return response()->json([
                'message' => 'Hệ thống đang gặp lỗi, vui lòng thử lại',
            ], 500);
        }
    }

    public function logout(Request $request)
    {
        $token = $request->user()?->currentAccessToken();
        if ($token instanceof \Laravel\Sanctum\PersonalAccessToken) {
            $token->delete();
        }
        if ($request->hasSession()) {
            Auth::guard('web')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();
        }
        return response()->json(['message' => 'Đã đăng xuất']);
    }
}
