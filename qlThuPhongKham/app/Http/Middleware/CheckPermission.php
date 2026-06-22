<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class CheckPermission
{
    public function handle(
        Request $request,
        Closure $next,
        ...$permissions
    ) {

        $user = $request->user();

        // =========================
        // CHƯA LOGIN
        // =========================
        if (!$user) {

            return response()->json([

                'message' =>
                'Chưa đăng nhập'

            ], 401);
        }

        // =========================
        // LẤY QUYỀN USER
        // =========================
        $userPermissions =

        $user->vaiTro
            ->quyens
            ->pluck('ten_quyen')
            ->toArray();

        // =========================
        // ADMIN BYPASS
        // =========================
        if (
            in_array(
                'admin',
                $userPermissions
            )
        ) {

            return $next($request);
        }

        // =========================
        // CHECK QUYỀN
        // =========================
        foreach (
            $permissions
            as $permission
        ) {

            if (
                in_array(
                    $permission,
                    $userPermissions
                )
            ) {

                return $next($request);
            }
        }

        // =========================
        // KHÔNG CÓ QUYỀN
        // =========================
        return response()->json([

            'message' =>

            'Bạn không có quyền thực hiện hành động này.',

            'required_permissions' =>
            $permissions,

            'your_permissions' =>
            $userPermissions

        ], 403);
    }
}