<?php
namespace App\Http\Controllers;
use App\Models\ThongBao;
use App\Models\NguoiDungThongBao;
use App\Models\TaiKhoan;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ThongBaoController extends Controller
{
    // =========================
    // DANH SÁCH THÔNG BÁO USER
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
    // TẠO THÔNG BÁO
    // =========================

    public function store(Request $request)
    {
        $request->validate([

            'tieu_de' =>
                'required',

            'noi_dung' =>
                'required',

            'doi_tuong' =>
                'required',
        ]);

        // =========================
        // TẠO THÔNG BÁO
        // =========================

        $thongBao =
            ThongBao::create([

                'tieu_de' =>
                    $request->tieu_de,

                'noi_dung' =>
                    $request->noi_dung,

                'loai' =>
                    $request->doi_tuong,
            ]);

        // =========================
        // LẤY USER
        // =========================

        $users = [];

        // =========================
        // TẤT CẢ
        // =========================

        if (
            $request->doi_tuong
            === 'all'
        ) {

            $users =
                TaiKhoan::all();
        }

        // =========================
        // NHÂN VIÊN
        // =========================

        elseif (
            $request->doi_tuong
            === 'nhan_vien'
        ) {

            $users =
                TaiKhoan::whereHas(

                    'vaiTro',

                    function ($q) {

                        $q->whereIn(

                            'ten_vai_tro',

                            [
                                'bac_si',
                                'le_tan',
                                'thu_ngan'
                            ]
                        );
                    }

                )->get();
        }

        // =========================
        // ROLE KHÁC
        // =========================

        else {

            $users =
                TaiKhoan::whereHas(

                    'vaiTro',

                    function ($q) use ($request) {

                        $q->where(

                            'ten_vai_tro',

                            $request->doi_tuong
                        );
                    }

                )->get();
        }

        // =========================
        // GÁN USER
        // =========================

        foreach ($users as $user) {

            NguoiDungThongBao::create([

                'tai_khoan_id' =>
                    $user->id,

                'thong_bao_id' =>
                    $thongBao->id,
            ]);
        }

        return response()->json([

            'message' =>
                'Gửi thông báo thành công',

            'data' =>
                $thongBao
        ]);
    }

    // =========================
    // ĐÁNH DẤU ĐÃ ĐỌC
    // =========================

    public function daDoc($id)
    {
        $item =
            NguoiDungThongBao::find($id);

        if (!$item) {

            return response()->json([

                'message' =>
                    'Không tìm thấy'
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
    // XÓA THÔNG BÁO
    // =========================

    public function destroy($id)
    {
        $thongBao =
            ThongBao::find($id);

        if (!$thongBao) {

            return response()->json([

                'message' =>
                    'Không tìm thấy'
            ], 404);
        }

        // =========================
        // XÓA LIÊN KẾT USER
        // =========================

        NguoiDungThongBao::where(

            'thong_bao_id',

            $id

        )->delete();

        // =========================
        // XÓA THÔNG BÁO
        // =========================

        $thongBao->delete();

        return response()->json([

            'message' =>
                'Xóa thông báo thành công'
        ]);
    }
}