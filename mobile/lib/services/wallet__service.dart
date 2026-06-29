import '../model/vi_tien.dart';
import '../model/giao_dich_vi.dart';
import 'ApiService.dart';

class WalletService {

  final ApiService _api =
  ApiService();

  // =========================
  // LẤY THÔNG TIN VÍ
  // =========================
  Future<ViTienModel?>
  getWallet() async {

    print(
      "==================== GET WALLET ====================",
    );

    try {

      final response =

      await _api.get(
        "vi-tien",
      );

      print(
        "RAW RESPONSE:",
      );

      print(response);

      if (response == null) {

        print(
          "KHÔNG LẤY ĐƯỢC VÍ",
        );

        return null;
      }

      final wallet =

      ViTienModel.fromJson(
        response,
      );

      print(
        "ID VÍ:",
      );

      print(wallet.id);

      print(
        "SỐ DƯ HIỆN TẠI:",
      );

      print(wallet.soDu);

      print(
        "===================================================",
      );

      return wallet;

    } catch (e) {

      print(
        "LỖI GET WALLET:",
      );

      print(e);

      return null;
    }
  }

  // =========================
  // LỊCH SỬ GIAO DỊCH
  // =========================
  Future<List<GiaoDichViModel>>
  getHistories() async {

    print(
      "==================== HISTORY ====================",
    );

    try {

      final response =

      await _api.get(
        "vi-tien/lich-su",
      );

      print(
        "RAW HISTORY RESPONSE:",
      );

      print(response);

      if (response == null) {

        print(
          "KHÔNG CÓ LỊCH SỬ",
        );

        return [];
      }

      // API TRẢ LIST
      if (response is! List) {

        print(
          "RESPONSE KHÔNG PHẢI LIST",
        );

        return [];
      }

      final histories =

      response

          .map<GiaoDichViModel>(

            (e) =>

            GiaoDichViModel.fromJson(
              e,
            ),
      )

          .toList();

      print(
        "TỔNG GIAO DỊCH:",
      );

      print(histories.length);

      for (var item in histories) {

        print(
          "MÃ GD: ${item.maGiaoDich}",
        );

        print(
          "SỐ TIỀN: ${item.soTien}",
        );

        print(
          "TRẠNG THÁI: ${item.trangThai}",
        );

        print(
          "LOẠI: ${item.loai}",
        );

        print(
          "--------------------------------",
        );
      }

      print(
        "===================================================",
      );

      return histories;

    } catch (e) {

      print(
        "LỖI HISTORY:",
      );

      print(e);

      return [];
    }
  }

  // =========================
  // THANH TOÁN BẰNG VÍ
  // =========================
  Future<Map<String, dynamic>?>
  thanhToanBangVi(
      double soTien
      ) async {

    print(
      "==================== THANH TOÁN VÍ ====================",
    );

    print(
      "SỐ TIỀN:",
    );

    print(soTien);

    try {

      final response =

      await _api.post(

        "vi-tien/thanh-toan",

        {
          "so_tien": soTien,
        },
      );

      print(
        "RESPONSE:",
      );

      print(response);

      // FAIL
      if (response == null) {

        print(
          "API KHÔNG RESPONSE",
        );

        return {
          "success": false,
          "message": "Không gọi được API"
        };
      }

      // SUCCESS FALSE
      if (response['success'] != true) {

        print(
          "THANH TOÁN THẤT BẠI",
        );

        print(
          response['message'],
        );

        return response;
      }

      print(
        "THANH TOÁN THÀNH CÔNG",
      );

      print(
        "SỐ DƯ MỚI:",
      );

      print(
        response['so_du_moi'],
      );

      print(
        "===================================================",
      );

      return response;

    } catch (e) {

      print(
        "LỖI THANH TOÁN VÍ:",
      );

      print(e);

      return {
        "success": false,
        "message": e.toString()
      };
    }
  }

  // =========================
  // TẠO NẠP TIỀN QR
  // =========================
  Future<Map<String, dynamic>?>
  taoNapTien(
      double soTien
      ) async {

    print(
      "==================== TẠO QR NẠP TIỀN ====================",
    );

    print(
      "SỐ TIỀN:",
    );

    print(soTien);

    try {

      final response =

      await _api.post(

        "vi-tien/nap-tien",

        {
          "so_tien": soTien,
        },
      );

      print(
        "RESPONSE:",
      );

      print(response);

      if (response != null &&
          response['success'] == true) {

        print(
          "MÃ GIAO DỊCH:",
        );

        print(
          response['data']
          ['ma_giao_dich'],
        );

        print(
          "QR URL:",
        );

        print(
          response['data']
          ['qr_url'],
        );
      }

      print(
        "===================================================",
      );

      return response;

    } catch (e) {

      print(
        "LỖI TẠO QR:",
      );

      print(e);

      return null;
    }
  }

  // =========================
  // ĐÃ CHUYỂN KHOẢN
  // =========================
  Future<Map<String, dynamic>?>
  daChuyenKhoan(
      int giaoDichId
      ) async {

    print(
      "==================== ĐÃ CHUYỂN KHOẢN ====================",
    );

    print(
      "ID:",
    );

    print(giaoDichId);

    try {

      final response =

      await _api.post(

        "vi-tien/da-chuyen-khoan/$giaoDichId",

        {},
      );

      print(
        "RESPONSE:",
      );

      print(response);

      print(
        "===================================================",
      );

      return response;

    } catch (e) {

      print(
        "LỖI ĐÃ CHUYỂN KHOẢN:",
      );

      print(e);

      return null;
    }
  }

  // =========================
  // ADMIN XÁC NHẬN QR
  // =========================
  Future<Map<String, dynamic>?>
  xacNhanThanhToan(
      int giaoDichId
      ) async {

    print(
      "==================== XÁC NHẬN QR ====================",
    );

    print(
      "ID:",
    );

    print(giaoDichId);

    try {

      final response =

      await _api.post(

        "admin/vi-tien/xac-nhan/$giaoDichId",

        {},
      );

      print(
        "RESPONSE:",
      );

      print(response);

      print(
        "===================================================",
      );

      return response;

    } catch (e) {

      print(
        "LỖI XÁC NHẬN QR:",
      );

      print(e);

      return null;
    }
  }
}