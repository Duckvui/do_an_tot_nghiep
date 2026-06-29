<?php

namespace App\Http\Controllers;

use App\Models\AnhDichVu;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AnhDichVuController extends Controller
{
    public function index()
    {
        return AnhDichVu::all();
    }

    public function store(Request $request)
    {
        $request->validate([

            'dich_vu_id' => 'required',

            'hinh_anh' => 'required|image'
        ]);

        $path = $request
            ->file('hinh_anh')
            ->store(
                'dich-vu',
                'public'
            );

        $image = AnhDichVu::create([

            'dich_vu_id' =>
                $request->dich_vu_id,

            'hinh_anh' =>
                $path
        ]);

        return response()->json([
            'success' => true,
            'data' => $image
        ]);
    }

    public function destroy($id)
    {
        $image =
            AnhDichVu::findOrFail($id);

        Storage::disk('public')
            ->delete(
                $image->hinh_anh
            );

        $image->delete();

        return response()->json([
            'success' => true
        ]);
    }
}