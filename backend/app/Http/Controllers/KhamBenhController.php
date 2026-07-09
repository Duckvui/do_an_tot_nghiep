<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\TiepDon;
use App\Models\KhamBenh;
use App\Models\ChiDinh;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Events\TiepDonCreated;
class KhamBenhController extends Controller
{

    /**
     * =========================
     * DANH SÁCH CHỜ KHÁM
     * =========================
     */

    public function getDanhSachChoKham()
    {

        $data = TiepDon::with([

            'benhNhan',
            'bacSi',
            'dichVu',
            'lichHen'

        ])

        ->whereIn('trang_thai', [

            'cho_kham',
            'hoan_thanh',
            'cho_phau_thuat'

        ])

        ->orderByRaw("

            CASE

                WHEN lich_hen_id IS NOT NULL

                THEN 0

                ELSE 1

            END

        ")

        ->orderBy('gio_hen', 'asc')

        ->get()

        ->map(function ($item) {

            $coDatLich =

                $item->lich_hen_id != null;

            $gioHenFormat =

                $item->gio_hen

                ? date(
                    'H:i',
                    strtotime(
                        $item->gio_hen
                    )
                )

                : null;

            $daToiGio =

                $coDatLich

                &&

                $item->ngay_hen
                == now()->format('Y-m-d')

                &&

                $item->gio_hen
                <= now()->format('H:i:s');

            $item->uu_tien = $daToiGio;

            $item->gio_hen_format =
                $gioHenFormat;

            $item->thong_bao =

                $daToiGio

                ? 'ĐẾN GIỜ KHÁM'

                : (

                    $coDatLich

                    ? 'BỆNH NHÂN ĐẶT LỊCH'

                    : null
                );

            return $item;
        });

        return response()->json(
            $data
        );
    }

    /**
     * =========================
     * DANH SÁCH ĐÃ KHÁM
     * =========================
     */

    public function getDanhSachDaKham()
    {
        return response()->json(

            TiepDon::with([

                'benhNhan',
                'bacSi',
                'dichVu',
                'phong'

            ])

            ->where('trang_thai', '!=', 'cho_kham')

            ->orderBy('updated_at', 'desc')

            ->get()
        );
    }

    /**
     * =========================
     * UPDATE KHÁM
     * =========================
     */

    /**
 * =========================
 * UPDATE KHÁM
 * =========================
 */

public function update(
    Request $request,
    $id
) {

    DB::beginTransaction();

    try {

        /**
         * =====================
         * 1. TIẾP ĐÓN
         * =====================
         */

        $tiepDon = TiepDon::findOrFail($id);
        if ($tiepDon->trang_thai === 'da_thanh_toan') {

            DB::rollBack();

            return response()->json([
                'success' => false,
                'message' => 'Phiếu khám đã thanh toán, không được chỉnh sửa'
            ], 403);

        }

        /**
         * QUAN TRỌNG:
         * FRONTEND GỬI GÌ
         * THÌ UPDATE ĐÚNG TRẠNG THÁI ĐÓ
         */

        $trangThaiMoi =

            $request->trang_thai_moi

            ??

            'cho_phau_thuat';

        $tiepDon->update([

            'trang_thai' =>
                $trangThaiMoi
        ]);

        /**
         * =====================
         * 2. KHÁM BỆNH
         * =====================
         */

        $khamBenh =
            KhamBenh::updateOrCreate(

                [

                    'tiep_don_id' => $id

                ],

                [

                    'bac_si_id' =>

                        $tiepDon->bac_si_id
                        ?? 1,

                    'trieu_chung' =>

                        $request->trieu_chung
                        ?? '',

                    'ket_luan' =>

                        $request->ket_luan
                        ?? '',

                    /**
                     * KHÁM BỆNH CŨNG THEO
                     * TRẠNG THÁI FRONTEND
                     */

                    'trang_thai' =>

                        $trangThaiMoi
                ]
            );

        /**
         * =====================
         * 3. CHỈ ĐỊNH
         * =====================
         */

        if (

            $request->has('teeth_data')

            &&

            is_array(
                $request->teeth_data
            )

        ) {

            /**
             * XÓA CŨ
             */

            DB::table('chi_dinh')

                ->where(
                    'kham_benh_id',
                    $khamBenh->id
                )

                ->delete();

            DB::table('lich_su_rang')

                ->where(
                    'kham_benh_id',
                    $khamBenh->id
                )

                ->delete();

            foreach (

                $request->teeth_data
                as $soRang => $info

            ) {

                if (
                    !empty(
                        $info['methods']
                    )
                ) {

                    $methods =
                        array_unique(
                            $info['methods']
                        );

                    foreach (
                        $methods
                        as $methodName
                    ) {

                        $dichVu =
                            DB::table('dich_vu')

                            ->where(
                                'ten_dich_vu',
                                'like',
                                "%$methodName%"
                            )

                            ->first();

                        $chiDinhId =

                            DB::table('chi_dinh')

                            ->insertGetId([

                                'kham_benh_id' =>

                                    $khamBenh->id,

                                'dich_vu_id' =>

                                    $dichVu?->id,

                                /**
                                 * NẾU CHỈ ĐỊNH
                                 * => CHỜ THỰC HIỆN
                                 */
                                'phong_id' =>

                                    $request->phong_chi_dinh_id,

                                'bac_si_thuc_hien_id' =>

                                    $request->bac_si_chi_dinh,
                                'trang_thai' =>

                                    (

                                        $trangThaiMoi
                                        == 'cho_phau_thuat'

                                    )

                                    ? 'cho_thuc_hien'

                                    : 'da_thuc_hien',

                                'ket_qua' =>

                                    "Răng $soRang - $methodName",

                                'created_at' => now(),

                                'updated_at' => now()
                            ]);

                        DB::table('lich_su_rang')

                            ->insert([

                                'benh_nhan_id' =>

                                    $tiepDon->benh_nhan_id,

                                'kham_benh_id' =>

                                    $khamBenh->id,

                                'chi_dinh_id' =>

                                    $chiDinhId,

                                'so_rang' =>

                                    $soRang,

                                'benh_ly' =>

                                    json_encode(
                                        $info['diseases']
                                        ?? []
                                    ),

                                'phuong_phap' =>

                                    json_encode(
                                        [$methodName]
                                    ),

                                'created_at' => now(),

                                'updated_at' => now()
                            ]);
                    }
                }
            }
        }

        /**
         * =====================
         * 4. ĐƠN THUỐC
         * =====================
         */

        if (

            $request->has('don_thuoc')

            &&

            is_array(
                $request->don_thuoc
            )

        ) {

            /**
             * XÓA ĐƠN CŨ
             */

            $donCu = DB::table('don_thuoc')

                ->where(
                    'kham_benh_id',
                    $khamBenh->id
                )

                ->first();

            if ($donCu) {

                DB::table('chi_tiet_don_thuoc')

                    ->where(
                        'don_thuoc_id',
                        $donCu->id
                    )

                    ->delete();

                DB::table('don_thuoc')

                    ->where(
                        'id',
                        $donCu->id
                    )

                    ->delete();
            }

            $validItems =

                array_filter(

                    $request->don_thuoc,

                    fn($i) =>
                        isset($i['id'])
                );

            if (
                count($validItems) > 0
            ) {

                $donThuocId =

                    DB::table('don_thuoc')

                    ->insertGetId([

                        'kham_benh_id' =>

                            $khamBenh->id,
                        'bac_si_id'    => $tiepDon->bac_si_id,
                        'created_at' => now(),

                        'updated_at' => now()
                    ]);

                foreach (
                    $validItems as $t
                ) {

                    DB::table(
                        'chi_tiet_don_thuoc'
                    )

                    ->insert([

                        'don_thuoc_id' =>

                            $donThuocId,

                        'thuoc_id' =>

                            $t['id'],

                        'so_luong' =>

                            $t['quantity']
                            ?? 1,

                        'lieu_dung' =>

                            $t['instruction']
                            ?? '',

                        'created_at' => now(),

                        'updated_at' => now()
                    ]);
                }
            }
        }

        DB::commit();
         event(new TiepDonCreated());

        return response()->json([

            'success' => true,

            'message' =>
                'Lưu khám bệnh thành công'
        ]);

    } catch (\Exception $e) {

        DB::rollBack();

        Log::error($e);

        return response()->json([

            'success' => false,

            'message' =>
                $e->getMessage(),

            'line' =>
                $e->getLine()

        ], 500);
    }
}
    /**
     * =========================
     * CHI TIẾT KHÁM
     * =========================
     */


public function chiTiet($id)
{
    try {

        $khamBenh = KhamBenh::with([

            'chiDinh',

            'lichSuRang',

            'donThuoc',

            'donThuoc.chiTietDonThuoc',

            'donThuoc.chiTietDonThuoc.thuoc'

        ])

        ->where(
            'tiep_don_id',
            $id
        )

        ->first();

        /**
         * =========================
         * CHƯA KHÁM
         * =========================
         */

        if (!$khamBenh) {

            return response()->json([

                'da_kham' => false,

                'trieu_chung' => '',

                'ket_luan' => '',

                'teeth_data' => [],

                'don_thuoc' => [],

                'phong_chi_dinh_id' => null

            ]);
        }

        /**
         * =========================
         * RĂNG + DỊCH VỤ
         * =========================
         */

        $teethData = [];

        if ($khamBenh->lichSuRang) {

            foreach (
                $khamBenh->lichSuRang
                as $rang
            ) {

                if (
                    !isset(
                        $teethData[$rang->so_rang]
                    )
                ) {

                    $teethData[$rang->so_rang] = [

                        'diseases' => [],

                        'methods' => []

                    ];
                }

                /**
                 * BỆNH LÝ
                 */

                $benhLy =
                    json_decode(
                        $rang->benh_ly,
                        true
                    ) ?? [];

                /**
                 * PHƯƠNG PHÁP
                 */

                $phuongPhap =
                    json_decode(
                        $rang->phuong_phap,
                        true
                    ) ?? [];

                if (is_array($benhLy)) {

                    $teethData[$rang->so_rang]['diseases'] =

                        array_values(

                            array_unique(

                                array_merge(

                                    $teethData[$rang->so_rang]['diseases'],

                                    $benhLy
                                )
                            )
                        );
                }

                if (is_array($phuongPhap)) {

                    $teethData[$rang->so_rang]['methods'] =

                        array_values(

                            array_unique(

                                array_merge(

                                    $teethData[$rang->so_rang]['methods'],

                                    $phuongPhap
                                )
                            )
                        );
                }
            }
        }

        /**
         * =========================
         * THUỐC
         * =========================
         */

        $donThuoc = [];

        if (

            $khamBenh->donThuoc

            &&

            $khamBenh->donThuoc->chiTietDonThuoc

        ) {

            foreach (

                $khamBenh->donThuoc->chiTietDonThuoc
                as $ct

            ) {

                $donThuoc[] = [

                    'id' =>

                        $ct->thuoc_id,

                    'name' =>

                        optional(
                            $ct->thuoc
                        )->ten_thuoc,

                    'quantity' =>

                        $ct->so_luong,

                    'instruction' =>

                        $ct->lieu_dung
                ];
            }
        }

        /**
         * =========================
         * RESPONSE
         * =========================
         */

        return response()->json([

            'da_kham' => true,

            'trieu_chung' =>
                $khamBenh->trieu_chung,

            'ket_luan' =>
                $khamBenh->ket_luan,

            'teeth_data' =>
                $teethData,

            'don_thuoc' =>
                $donThuoc,

            'phong_chi_dinh_id' =>

                optional(
                    $khamBenh
                        ->chiDinh
                        ->first()
                )->phong_id

        ]);

    } catch (\Exception $e) {

        return response()->json([

            'message' =>
                $e->getMessage(),

            'line' =>
                $e->getLine()

        ], 500);
    }
}
}