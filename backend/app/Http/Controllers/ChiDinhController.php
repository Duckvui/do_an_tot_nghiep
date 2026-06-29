<?php

namespace App\Http\Controllers;

use App\Models\ChiDinh;
use App\Models\TiepDon;
use App\Models\DichVu;
use App\Models\KhamBenh;
use App\Models\BenhNhan;
use App\Models\BacSi;
use App\Models\PhongKham;

use Illuminate\Http\Request;

class ChiDinhController extends Controller
{
    public function getAllChiDinh()
    {
        try {

            $ds = ChiDinh::with([

                    'dichVu',

                    'khamBenh.tiepDon.benhNhan',

                    'khamBenh.bacSi',

                    'bacSiThucHien',

                    'phong'

                ])

                ->whereIn('trang_thai', [

                    'cho_thuc_hien',

                    'dang_thuc_hien'

                ])

                ->orderBy('created_at', 'desc')

                ->get();

            /**
             * ====================================
             * GROUP THEO KHÁM BỆNH
             * ====================================
             */

            $result =

                $ds

                ->groupBy(function ($item) {

                    return $item->kham_benh_id;

                })

                ->map(function ($group) {

                    $first = $group->first();

                    $kham = $first->khamBenh;

                    $tiepDon = $kham?->tiepDon;

                    $benhNhan = $tiepDon?->benhNhan;

                    $bacSiKham = $kham?->bacSi;

                    /**
                     * =========================
                     * DANH SÁCH RĂNG
                     * =========================
                     */

                    $danhSachRang =

                        $group

                        ->groupBy(function ($item) {

                            preg_match(

                                '/\d+/',

                                $item->ket_qua ?? '',

                                $matches
                            );

                            return (string)
                                ($matches[0] ?? 'N/A');

                        })

                        ->map(function ($items, $rang) {

                            $dichVuList = [];

                            foreach ($items as $item) {

                                $bacSiThucHien =
                                    $item->bacSiThucHien;

                                $bacSiKham =
                                    $item->khamBenh?->bacSi;

                                $phong =
                                    $item->phong;

                                $dichVuList[] = [

                                    'id' =>

                                        $item->id,

                                    'ten_dich_vu' =>

                                        $item->dichVu?->ten_dich_vu
                                        ?? 'N/A',

                                    /**
                                     * BÁC SĨ
                                     */

                                    'bac_si' =>

                                        $bacSiThucHien?->ho_ten

                                        ??

                                        $bacSiKham?->ho_ten

                                        ??

                                        'Chưa có',

                                    /**
                                     * PHÒNG
                                     */

                                    'phong' =>

                                        $phong?->ten_phong
                                        ?? 'Chưa có',

                                    'trang_thai' =>

                                        $item->trang_thai,

                                    'thoi_gian' =>

                                        $item->created_at?->format('H:i')

                                        ?? '--:--',
                                ];
                            }

                            return [

                                'rang' => $rang,

                                'dich_vu' => $dichVuList

                            ];

                        })

                        ->values();

                    /**
                     * =========================
                     * RESPONSE
                     * =========================
                     */

                    return [

                        'kham_benh_id' =>

                            $kham?->id,

                        'ten_bn' =>

                            $benhNhan?->ho_ten
                            ?? 'N/A',

                        'ma_bn' =>

                            'BN' .
                            ($benhNhan?->id ?? '0'),

                        'bac_si_kham' =>

                            $bacSiKham?->ho_ten
                            ?? 'N/A',

                        /**
                         * BỆNH LÝ
                         */

                        'chi_tiet_benh_ly' => [

                            'trieu_chung' =>

                                !empty(
                                    $kham?->trieu_chung
                                )

                                ? $kham->trieu_chung

                                : 'Chưa nhập',

                            'chan_doan' =>

                                !empty(
                                    $kham?->ket_luan
                                )

                                ? $kham->ket_luan

                                : 'Chưa nhập',
                        ],

                        /**
                         * DANH SÁCH RĂNG
                         */

                        'danh_sach' =>

                            $danhSachRang
                    ];

                })

                ->values();

            return response()->json(
                $result
            );

        } catch (\Exception $e) {

            return response()->json([

                'error' =>
                    $e->getMessage()

            ], 500);
        }
    }

    /**
     * =========================
     * TIẾP NHẬN
     * =========================
     */

    public function tiepNhan($id)
    {
        $chiDinh = ChiDinh::findOrFail($id);

        $chiDinh->update([

            'trang_thai' =>
                'dang_thuc_hien'

        ]);

        return response()->json([

            'message' =>
                'Thành công'

        ]);
    }

    /**
     * =========================
     * HOÀN THÀNH
     * =========================
     */

    public function hoanThanh(
        Request $request,
        $id
    ) {

        $chiDinh = ChiDinh::findOrFail($id);

        $chiDinh->update([

            'trang_thai' =>
                'hoan_thanh',

            'ket_qua' =>
                $request->ghi_chu
        ]);

        return response()->json([

            'message' =>
                'Thành công'

        ]);
    }
}