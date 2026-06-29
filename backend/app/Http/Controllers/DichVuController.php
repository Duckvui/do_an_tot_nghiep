<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\DichVu;
use App\Models\AnhDichVu;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class DichVuController extends Controller
{
    // =========================
    // LIST: Lấy tất cả + ảnh
    // =========================
    public function index()
    {
        return response()->json(DichVu::with('anhDichVu')->latest()->get());
    }

    // =========================
    // DETAIL: Lấy 1 dịch vụ + ảnh
    // =========================
    public function show($id)
    {
        $dichVu = DichVu::with('anhDichVu')->find($id);

        if (!$dichVu) {
            return response()->json(['message' => 'Dịch vụ không tồn tại'], 404);
        }

        return response()->json($dichVu);
    }

    // =========================
    // CREATE: Thêm dịch vụ + mảng ảnh
    // =========================
    public function store(Request $request)
{
    $request->validate([
        'ten_dich_vu' => 'required|string|max:255',
        'loai' => 'required|in:Khám tổng quát,Điều trị,Thẩm mỹ',
        'gia' => 'required|numeric',
        'mo_ta' => 'nullable|string',
        'images' => 'nullable|array', 
        'images.*' => 'image|mimes:jpeg,png,jpg,gif|max:2048', // Kiểm tra định dạng file
    ]);

    $dichVu = DB::transaction(function () use ($request) {
        $dv = DichVu::create($request->only(['ten_dich_vu', 'loai', 'gia', 'mo_ta']));

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                // Lưu file vào storage/app/public/dich_vu
                $path = $image->store('dich_vu', 'public');
                // Lưu đường dẫn vào database
                $dv->anhDichVu()->create(['hinh_anh' => '/storage/' . $path]);
            }
        }
        return $dv->load('anhDichVu');
    });

    return response()->json(['message' => 'Thành công', 'data' => $dichVu], 201);
}

public function update(Request $request, $id)
    {
        $dichVu = DichVu::find($id);
        if (!$dichVu) return response()->json(['message' => 'Không tồn tại'], 404);

        // Debug: Kiểm tra xem dữ liệu có thực sự vào được server không
        // \Log::info('Data received:', $request->all());

        $request->validate([
            'ten_dich_vu' => 'required|string|max:255',
            'loai' => 'required|in:Khám tổng quát,Điều trị,Thẩm mỹ',
            'gia' => 'required|numeric',
        ]);

        DB::transaction(function () use ($request, $dichVu) {
            // Update thông tin dịch vụ
            $dichVu->update($request->only(['ten_dich_vu', 'loai', 'gia', 'mo_ta']));

            // Xử lý ảnh: Chỉ xóa và thêm mới khi có file images[] gửi lên
            if ($request->hasFile('images')) {
                // Xóa vật lý file cũ trên storage (nếu cần)
                foreach ($dichVu->anhDichVu as $anh) {
                    $path = str_replace('/storage/', '', $anh->hinh_anh);
                    Storage::disk('public')->delete($path);
                }
                
                // Xóa record trong DB
                $dichVu->anhDichVu()->delete();
                
                // Lưu ảnh mới
                foreach ($request->file('images') as $image) {
                    $path = $image->store('dich_vu', 'public');
                    $dichVu->anhDichVu()->create(['hinh_anh' => '/storage/' . $path]);
                }
            }
        });

        return response()->json([
            'message' => 'Cập nhật thành công', 
            'data' => $dichVu->fresh(['anhDichVu'])
        ]);
    }

    // =========================
    // DELETE: Xóa (Ảnh tự xóa theo cascade)
    // =========================
    public function destroy($id)
    {
        $dichVu = DichVu::find($id);
        if (!$dichVu) {
            return response()->json(['message' => 'Dịch vụ không tồn tại'], 404);
        }

        $dichVu->delete();
        return response()->json(['message' => 'Xóa dịch vụ thành công']);
    }

    // =========================
    // CÁC HÀM LỌC (Thêm with('anhDichVu'))
    // =========================
    public function khamTongQuat()
    {
        return response()->json(DichVu::with('anhDichVu')->where('loai', 'Khám tổng quát')->latest()->get());
    }

    public function dieuTri()
    {
        return response()->json(DichVu::with('anhDichVu')->where('loai', 'Điều trị')->latest()->get());
    }

    public function thamMy()
    {
        return response()->json(DichVu::with('anhDichVu')->where('loai', 'Thẩm mỹ')->latest()->get());
    }
}