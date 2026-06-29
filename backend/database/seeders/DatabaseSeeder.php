<?php

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ======================================================
        // 1. VAI TRÒ
        // ======================================================
        $tenVaiTro = [
            'admin',
            'bac_si',
            'le_tan',
            'duoc_si',
            'thu_ngan',
            'benh_nhan'
        ];

        $vaitroIds = [];
        foreach ($tenVaiTro as $ten) {
            $vaitroIds[$ten] = DB::table('vai_tro')->insertGetId([
                'ten_vai_tro' => $ten,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        // ======================================================
        // 2. PHÂN QUYỀN
        // ======================================================
        foreach ($tenVaiTro as $quyen) {
            $quyenId = DB::table('quyen')->insertGetId([
                'ten_quyen' => $quyen,
                'mo_ta' => 'Quyền ' . $quyen,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            DB::table('vai_tro_quyen')->insert([
                'vai_tro_id' => $vaitroIds[$quyen],
                'quyen_id' => $quyenId,
            ]);
        }

        // ======================================================
        // 3. PHÒNG KHÁM
        // ======================================================
        $phongs = [
            'Phòng khám 1',
            'Phòng khám 2',
            'Phòng tiểu phẫu',
            'Phòng Implant',
        ];

        foreach ($phongs as $tenPhong) {
            DB::table('phong_khams')->insert([
                'ten_phong' => $tenPhong,
                'trang_thai' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        // ======================================================
        // 4. DANH MỤC CA LÀM VIỆC
        // ======================================================
        $danhMucCa = [
            ['ten_ca' => 'Ca Sáng', 'gio_bat_dau' => '08:00:00', 'gio_ket_thuc' => '12:00:00'],
            ['ten_ca' => 'Ca Chiều', 'gio_bat_dau' => '13:30:00', 'gio_ket_thuc' => '17:30:00'],
            ['ten_ca' => 'Ca Tối', 'gio_bat_dau' => '18:00:00', 'gio_ket_thuc' => '21:00:00'],
        ];

        foreach ($danhMucCa as $ca) {
            DB::table('ca_lam_viecs')->insert([
                ...$ca,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        // ======================================================
        // 5. DỊCH VỤ
        // ======================================================
        $dichVus = [
            ['ten_dich_vu' => 'Khám răng tổng quát', 'loai' => 'Khám tổng quát', 'gia' => 100000, 'mo_ta' => 'Kiểm tra tổng quát răng miệng'],
            ['ten_dich_vu' => 'Lấy cao răng', 'loai' => 'Điều trị', 'gia' => 200000, 'mo_ta' => 'Làm sạch mảng bám và cao răng'],
            ['ten_dich_vu' => 'Hàn răng sâu', 'loai' => 'Điều trị', 'gia' => 300000, 'mo_ta' => 'Điều trị răng sâu nhẹ'],
            ['ten_dich_vu' => 'Nhổ răng khôn', 'loai' => 'Điều trị', 'gia' => 1500000, 'mo_ta' => 'Tiểu phẫu nhổ răng khôn'],
            ['ten_dich_vu' => 'Tẩy trắng răng', 'loai' => 'Thẩm mỹ', 'gia' => 2500000, 'mo_ta' => 'Làm trắng răng bằng công nghệ laser'],
            ['ten_dich_vu' => 'Trồng Implant', 'loai' => 'Thẩm mỹ', 'gia' => 15000000, 'mo_ta' => 'Cấy ghép Implant phục hình răng'],
        ];

        foreach ($dichVus as $dv) {
            DB::table('dich_vu')->insert([
                ...$dv,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        // ======================================================
        // 6. THUỐC
        // ======================================================
        $thuocs = [
            ['ten_thuoc' => 'Paracetamol', 'don_vi' => 'Viên', 'so_luong_ton' => 100, 'gia' => 2000],
            ['ten_thuoc' => 'Amoxicillin', 'don_vi' => 'Hộp', 'so_luong_ton' => 50, 'gia' => 120000],
            ['ten_thuoc' => 'Vitamin C', 'don_vi' => 'Viên', 'so_luong_ton' => 200, 'gia' => 1000],
        ];

        foreach ($thuocs as $thuoc) {
            DB::table('thuoc')->insert([
                ...$thuoc,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        // ======================================================
        // 7. VẬT TƯ
        // ======================================================
        $vatTus = [
            ['ten_vat_tu' => 'Găng tay y tế', 'don_vi_tinh' => 'Đôi', 'so_luong_ton' => 500, 'gia_von_nhap' => 3000],
            ['ten_vat_tu' => 'Khẩu trang', 'don_vi_tinh' => 'Cái', 'so_luong_ton' => 1000, 'gia_von_nhap' => 1000],
            ['ten_vat_tu' => 'Bông y tế', 'don_vi_tinh' => 'Gói', 'so_luong_ton' => 200, 'gia_von_nhap' => 15000],
        ];

        foreach ($vatTus as $vatTu) {
            DB::table('vat_tu')->insert([
                ...$vatTu,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        // ======================================================
        // 8. NHÂN VIÊN
        // ======================================================
        $configs = [
            ['role' => 'admin', 'name' => 'Quản trị', 'qty' => 1, 'user' => 'admin'],
            ['role' => 'bac_si', 'name' => 'Bác sĩ', 'qty' => 3, 'user' => 'bacsi'],
            ['role' => 'le_tan', 'name' => 'Lễ tân', 'qty' => 2, 'user' => 'letan'],
            ['role' => 'duoc_si', 'name' => 'Dược sĩ', 'qty' => 2, 'user' => 'duocsi'],
            ['role' => 'thu_ngan', 'name' => 'Thủ ngân', 'qty' => 1, 'user' => 'thungan'],
        ];

        $nhanVienIdsTheoRole = [];
        foreach ($configs as $conf) {
            for ($i = 1; $i <= $conf['qty']; $i++) {
                $username = $conf['user'] . $i;
                $hoTen = $conf['name'] . " " . $i;
                $sdt = '09' . rand(11111111, 99999999);

                $tkId = DB::table('tai_khoan')->insertGetId([
                    'username' => $username,
                    'password' => Hash::make('123456'),
                    'email' => $username . '@gmail.com',
                    'vai_tro_id' => $vaitroIds[$conf['role']],
                    'trang_thai'=> 'hoat_dong',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                $nhanVienIdsTheoRole[$conf['role']][] = $tkId;

                DB::table('ho_so_ca_nhan')->insert([
                    'tai_khoan_id' => $tkId,
                    'ho_ten' => $hoTen,
                    'avatar' => "https://i.pravatar.cc/150?u=" . $tkId,
                    'so_dien_thoai' => $sdt,
                    'ngay_sinh' => '1998-01-01',
                    'gioi_tinh' => rand(0, 1) ? 'Nam' : 'Nữ',
                    'dia_chi' => 'Hà Nội',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                DB::table('nhan_su')->insert([
                    'tai_khoan_id' => $tkId,
                    'ho_ten' => $hoTen,
                    'so_dien_thoai' => $sdt,
                    'chuyen_mon' => $conf['name'],
                    'dai_hoc' => 'ĐH Y Hà Nội',
                    'ngay_vao_lam' => now(),
                    'tinh_trang' => 'Đang làm việc',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                if ($conf['role'] == 'bac_si') {
                    DB::table('bac_si')->insert([
                        'tai_khoan_id' => $tkId,
                        'ho_ten' => $hoTen,
                        'so_dien_thoai' => $sdt,
                        'chuyen_khoa' => 'Nha khoa',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }
        }

        // ======================================================
        // 9. BỆNH NHÂN
        // ======================================================
        $benhNhanIds = [];
        for ($i = 1; $i <= 10; $i++) {
            $tkId = DB::table('tai_khoan')->insertGetId([
                'username' => 'benhnhan' . $i,
                'password' => Hash::make('123456'),
                'email' => 'benhnhan' . $i . '@gmail.com',
                'vai_tro_id' => $vaitroIds['benh_nhan'],
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $benhNhanIds[] = $tkId;

            DB::table('benh_nhan')->insert([
                'tai_khoan_id' => $tkId,
                'ho_ten' => 'Bệnh nhân ' . $i,
                'so_dien_thoai' => '08' . rand(11111111, 99999999),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        // ======================================================
        // 10. ĐIỂM DANH
        // ======================================================
        $leTanCap1Id = $nhanVienIdsTheoRole['le_tan'][0];
        
        $diemDanhId = DB::table('diem_danh')->insertGetId([
            'tai_khoan_id' => $leTanCap1Id,
            'ngay' => now()->toDateString(),
            'gio_vao' => now()->subHours(4),
            'gio_ra' => now()->subHours(2),
            'trang_thai' => 'Dung_gio',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // ======================================================
        // 11. CA LÀM VIỆC TIỀN MẶT
        // ======================================================
        $caId = DB::table('ca_lam_viec_tien_mat')->insertGetId([
            'tai_khoan_id' => $leTanCap1Id,
            'diem_danh_id' => $diemDanhId,
            'trang_thai' => 'dang_mo',
            'thoi_diem_mo' => now()->subHours(4),
            'thoi_diem_chot' => null,
            'tien_dau_ca' => 2000000.00,
            'tong_tien_mat_thu' => 1500000.00,
            'tong_tien_mat_chi' => 100000.00,
            'tien_ly_thuyet' => 3400000.00,
            'tien_thuc_te' => null,
            'chenh_lech' => null,
            'ghi_chu' => 'Ca sáng Lễ tân 1 trực quầy',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // ======================================================
        // 12. PHIẾU THU CHI NGOÀI VÀ HÓA ĐƠN MẪU
        // ======================================================
        DB::table('phieu_thu_chi_ca')->insert([
            'ca_id' => $caId,
            'loai_phieu' => 'chi_ngoai',
            'so_tien' => 100000.00,
            'ly_do' => 'Chi mua nước bình phục vụ khách tại quầy lễ tân',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $tiepDonId = DB::table('tiep_don')->insertGetId([
            'benh_nhan_id' => $benhNhanIds[0],
            'bac_si_id'    => $nhanVienIdsTheoRole['bac_si'][0],
            'dich_vu_id'   => 1,
            'phong_id'     => 1,
            'loai_tiep_don'=> 'vang_lai',
            'stt'          => 1,
            'trang_thai'   => 'hoan_thanh',
            'thoi_gian'    => now(),
            'created_at'   => now(),
            'updated_at'   => now(),
        ]);

        DB::table('hoa_don')->insert([
            'tiep_don_id' => $tiepDonId,
            'ca_id' => $caId,
            'tong_tien' => 1500000.00,
            'tien_khach_dua' => 2000000.00,
            'tien_tra_lai' => 500000.00,
            'trang_thai' => 'da_thanh_toan',
            'phuong_thuc_thanh_toan' => 'tien_mat',
            'thoi_diem_thanh_toan' => now(),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // ======================================================
        // 13. QUỸ
        // ======================================================
        DB::table('quys')->insert([
            'ten_quy' => 'Quỹ phòng khám',
            'so_du_hien_tai' => 3400000,
            'trang_thai' => 'Hoat_dong',
            'ghi_chu' => 'Quỹ thu ngân chính',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }
}