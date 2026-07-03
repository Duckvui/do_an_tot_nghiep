<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\DichVu;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

class DichVuController extends Controller
{
    public function index()
    {
        return response()->json(DichVu::with('anhDichVu')->latest()->get());
    }

    public function show($id)
    {
        $dichVu = DichVu::with('anhDichVu')->find($id);

        if (!$dichVu) {
            return response()->json(['message' => 'Dịch vụ không tồn tại'], 404);
        }

        return response()->json($dichVu);
    }

    public function store(Request $request)
    {
        $request->validate([
            'ten_dich_vu' => 'required|string|max:255',
            'loai' => 'required|in:Khám tổng quát,Điều trị,Thẩm mỹ',
            'gia' => 'required|numeric',
            'mo_ta' => 'nullable|string',
            'images' => 'nullable|array',
            'images.*' => 'image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ]);

        $dichVu = DB::transaction(function () use ($request) {
            $dv = DichVu::create($request->only(['ten_dich_vu', 'loai', 'gia', 'mo_ta']));

            $this->saveImages($request, $dv);

            return $dv->load('anhDichVu');
        });

        return response()->json(['message' => 'Thêm dịch vụ thành công', 'data' => $dichVu], 201);
    }

    public function update(Request $request, $id)
    {
        $dichVu = DichVu::with('anhDichVu')->find($id);

        if (!$dichVu) {
            return response()->json(['message' => 'Dịch vụ không tồn tại'], 404);
        }

        $request->validate([
            'ten_dich_vu' => 'required|string|max:255',
            'loai' => 'required|in:Khám tổng quát,Điều trị,Thẩm mỹ',
            'gia' => 'required|numeric',
            'mo_ta' => 'nullable|string',
            'images' => 'nullable|array',
            'images.*' => 'image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ]);

        DB::transaction(function () use ($request, $dichVu) {
            $dichVu->update($request->only(['ten_dich_vu', 'loai', 'gia', 'mo_ta']));

            if ($request->hasFile('images')) {
                $this->deleteImages($dichVu);
                $this->saveImages($request, $dichVu);
            }
        });

        return response()->json([
            'message' => 'Cập nhật dịch vụ thành công',
            'data' => $dichVu->fresh(['anhDichVu']),
        ]);
    }

    public function destroy($id)
    {
        $dichVu = DichVu::with('anhDichVu')->find($id);

        if (!$dichVu) {
            return response()->json(['message' => 'Dịch vụ không tồn tại'], 404);
        }

        DB::transaction(function () use ($dichVu) {
            $this->deleteImages($dichVu);
            $dichVu->delete();
        });

        return response()->json(['message' => 'Xóa dịch vụ thành công']);
    }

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

    private function saveImages(Request $request, DichVu $dichVu): void
    {
        if (!$request->hasFile('images')) {
            return;
        }

        $uploadPath = public_path('uploads/dich_vu');

        if (!File::exists($uploadPath)) {
            File::makeDirectory($uploadPath, 0755, true);
        }

        foreach ($request->file('images') as $image) {
            $fileName = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();

            $image->move($uploadPath, $fileName);

            $dichVu->anhDichVu()->create([
                'hinh_anh' => '/uploads/dich_vu/' . $fileName,
            ]);
        }
    }

    private function deleteImages(DichVu $dichVu): void
    {
        foreach ($dichVu->anhDichVu as $anh) {
            $filePath = public_path(ltrim($anh->hinh_anh, '/'));

            if (File::exists($filePath)) {
                File::delete($filePath);
            }
        }

        $dichVu->anhDichVu()->delete();
    }
}