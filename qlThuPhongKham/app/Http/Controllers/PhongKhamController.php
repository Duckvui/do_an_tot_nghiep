<?php

namespace App\Http\Controllers;

use App\Models\PhongKham;
use App\Models\TiepDon;
use App\Models\ChiDinh;
use Illuminate\Http\Request;

class PhongKhamController extends Controller
{
    /**
     * Lấy danh sách tất cả các phòng khám kèm bác sĩ trực
     */
    public function index()
    {
        $phongKhams = PhongKham::with('bacSi')->get();
        return response()->json($phongKhams);
    }

    /**
     * Lấy danh sách bệnh nhân đang chờ hoặc đang khám tại một phòng cụ thể
     * (Dùng cho màn hình sơ đồ phòng khám của ông)
     */
    public function getBenhNhanTaiPhong($id)
    {
        $phong = PhongKham::find($id);

        if (!$phong) {
            return response()->json(['message' => 'Không tìm thấy phòng'], 404);
        }

        // Nếu là phòng khám bình thường
        if ($phong->loai_phong === 'kham') {
            $data = TiepDon::with(['benhNhan', 'dichVu'])
                ->where('phong_id', $id)
                ->whereIn('trang_thai', ['cho_kham', 'dang_kham'])
                ->orderBy('thoi_gian', 'asc')
                ->get();
        } 
        // Nếu là phòng chức năng/phẫu thuật (Dựa trên bảng ChiDinh)
        else {
            $data = ChiDinh::with(['khamBenh.tiepDon.benhNhan', 'dichVu'])
                ->where('phong_id', $id)
                ->whereIn('trang_thai', ['cho_thuc_hien', 'dang_thuc_hien'])
                ->get();
        }

        return response()->json([
            'phong' => $phong,
            'danh_sach' => $data
        ]);
    }

    /**
     * Cập nhật trạng thái phòng (Trống/Đang trực)
     */
    public function updateStatus(Request $request, $id)
    {
        $phong = PhongKham::findOrFail($id);
        $phong->update([
            'trang_thai' => $request->trang_thai, // 0 hoặc 1
            'bac_si_id' => $request->bac_si_id   // Đổi bác sĩ trực nếu cần
        ]);

        return response()->json(['message' => 'Cập nhật phòng thành công', 'data' => $phong]);
    }
    public function getPhongChiDinh()
    {
        $phongChiDinhs = PhongKham::with('bacSi')

            ->where('loai_phong', '!=', 'kham')

            ->get();

        return response()->json($phongChiDinhs);
    }
    public function getPhongKham(){
        $phongKhams = PhongKham::with('bacSi')
        ->where('loai_phong','!=','phau_thuat')
        ->get();
        return response()->json($phongKhams);
    }
}
