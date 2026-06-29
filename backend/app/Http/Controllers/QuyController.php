<?php

namespace App\Http\Controllers;

use App\Models\Quy;
use Illuminate\Http\Request;

class QuyController extends Controller
{
    // =========================
    // DANH SÁCH QUỸ
    // =========================

    public function index()
    {
        $data = Quy::latest()->get();

        return response()->json($data);
    }

    // =========================
    // THÊM QUỸ
    // =========================

    public function store(Request $request)
    {
        $request->validate([

            'ten_quy' =>
                'required|string|max:255',
        ]);

        $quy = Quy::create([

            'ten_quy' =>
                $request->ten_quy,

            'so_du_hien_tai' =>
                $request->so_du_hien_tai ?? 0,

            'trang_thai' =>
                $request->trang_thai
                ?? 'Hoat_dong',

            'ghi_chu' =>
                $request->ghi_chu,
        ]);

        return response()->json([

            'message' =>
                'Tạo quỹ thành công',

            'data' => $quy
        ]);
    }

    // =========================
    // CHI TIẾT QUỸ
    // =========================

    public function show($id)
    {
        $quy = Quy::find($id);

        if (!$quy) {

            return response()->json([
                'message' =>
                    'Không tìm thấy quỹ'
            ], 404);
        }

        return response()->json($quy);
    }

    // =========================
    // CẬP NHẬT
    // =========================

    public function update(
        Request $request,
        $id
    )
    {
        $quy = Quy::find($id);

        if (!$quy) {

            return response()->json([
                'message' =>
                    'Không tìm thấy quỹ'
            ], 404);
        }

        $quy->update($request->all());

        return response()->json([

            'message' =>
                'Cập nhật thành công',

            'data' => $quy
        ]);
    }

    // =========================
    // XÓA
    // =========================

    public function destroy($id)
    {
        $quy = Quy::find($id);

        if (!$quy) {

            return response()->json([
                'message' =>
                    'Không tìm thấy quỹ'
            ], 404);
        }

        $quy->delete();

        return response()->json([
            'message' =>
                'Xóa quỹ thành công'
        ]);
    }
}