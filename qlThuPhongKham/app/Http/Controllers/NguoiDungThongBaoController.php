<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Illuminate\Support\Facades\Auth;

use App\Models\NguoiDungThongBao;

class NguoiDungThongBaoController extends Controller
{
    // =========================
    // DANH SÁCH THÔNG BÁO
    // =========================

    public function index()
    {
        return response()->json(

            NguoiDungThongBao::with(
                'thongBao'
            )

            ->where(
                'tai_khoan_id',
                Auth::id()
            )

            ->latest()

            ->get()
        );
    }

    // =========================
    // CHI TIẾT
    // =========================

    public function show($id)
    {
        $item =
            NguoiDungThongBao::with(
                'thongBao'
            )

            ->where(
                'tai_khoan_id',
                Auth::id()
            )

            ->find($id);

        if (!$item) {

            return response()->json([

                'message' =>
                    'Không tìm thấy'

            ], 404);
        }

        return response()->json([

            'data' => $item
        ]);
    }

    // =========================
    // ĐÁNH DẤU ĐÃ ĐỌC
    // =========================

    public function daDoc($id)
    {
        $item =
            NguoiDungThongBao::where(

                'tai_khoan_id',

                Auth::id()

            )->find($id);

        if (!$item) {

            return response()->json([

                'message' =>
                    'Không tìm thấy thông báo'

            ], 404);
        }

        $item->update([

            'da_doc' => true
        ]);

        return response()->json([

            'message' =>
                'Đã đọc thông báo'
        ]);
    }

    // =========================
    // THÔNG BÁO CHƯA ĐỌC
    // =========================

    public function chuaDoc()
    {
        return response()->json(

            NguoiDungThongBao::with(
                'thongBao'
            )

            ->where(
                'tai_khoan_id',
                Auth::id()
            )

            ->where(
                'da_doc',
                false
            )

            ->latest()

            ->get()
        );
    }

    // =========================
    // XÓA THÔNG BÁO
    // =========================

    public function destroy($id)
    {
        $item =
            NguoiDungThongBao::where(

                'tai_khoan_id',

                Auth::id()

            )->find($id);

        if (!$item) {

            return response()->json([

                'message' =>
                    'Không tìm thấy'

            ], 404);
        }

        $item->delete();

        return response()->json([

            'message' =>
                'Xóa thông báo thành công'
        ]);
    }

    // =========================
    // TẮT NHẬN THÔNG BÁO
    // =========================

    public function tatThongBao($id)
    {
        $item =
            NguoiDungThongBao::where(

                'tai_khoan_id',

                Auth::id()

            )->find($id);

        if (!$item) {

            return response()->json([

                'message' =>
                    'Không tìm thấy'

            ], 404);
        }

        $item->delete();

        return response()->json([

            'message' =>
                'Đã tắt thông báo'
        ]);
    }
}
