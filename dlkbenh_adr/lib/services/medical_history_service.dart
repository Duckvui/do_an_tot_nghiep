import 'dart:convert';

import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

import '../model/dat_lich.dart';
import '../model/bac_si.dart';

class LichSuKhamService {

  static const String baseUrl =
      'http://10.0.2.2:8000/api';

  /// =========================
  /// DS BÁC SĨ
  /// =========================
  static List<BacSiModel> dsBacSi = [];

  /// =========================
  /// LOAD BÁC SĨ
  /// =========================
  /// =========================
/// LOAD BÁC SĨ
/// =========================
static Future<void> loadBacSi() async {

  try {

    final response = await http.get(

      Uri.parse(
        '$baseUrl/public/bac-si',
      ),
    );

    print(
      "STATUS CODE: ${response.statusCode}",
    );

    print(
      "BODY: ${response.body}",
    );

    if (response.statusCode == 200) {

      final body =
          jsonDecode(response.body);

      List<dynamic> data =

          body is List

              ? body

              : body['data'] ?? [];

      dsBacSi = data
          .map<BacSiModel>((e) {

        return BacSiModel
            .fromJson(e);

      }).toList();

      print(
        "LOAD BÁC SĨ SUCCESS: ${dsBacSi.length}",
      );

    } else {

      dsBacSi = [];

      print(
        "LOAD BÁC SĨ FAILED",
      );
    }

  } catch (e) {

    dsBacSi = [];

    print(
      'LOAD BÁC SĨ ERROR: '
          '${e.toString()}',
    );
  }
}

  /// =========================
  /// TÊN BÁC SĨ
  /// =========================
  static String getTenBacSi(
      int? id,
      ) {

    if (id == null) {
      return 'Chưa phân công';
    }

    try {

      final bacSi =
      dsBacSi.firstWhere(
            (e) => e.id == id,
      );

      return bacSi.hoTen;

    } catch (e) {

      return 'Không xác định';
    }
  }

  /// =========================
  /// TOKEN
  /// =========================
  static Future<String?> getToken()
  async {

    SharedPreferences prefs =
    await SharedPreferences
        .getInstance();

    return prefs.getString(
      'auth_token',
    );
  }

  /// =========================
  /// LỊCH SỬ KHÁM
  /// =========================
  static Future<List<DatLichModel>>
  getLichSuKham() async {

    try {

      await loadBacSi();

      String? token =
      await getToken();

      final response = await http.get(

        Uri.parse(
          '$baseUrl/lich-su-kham',
        ),

        headers: {

          'Accept':
          'application/json',

          'Authorization':
          'Bearer $token',
        },
      );

      final body =
      jsonDecode(response.body);

      if (response.statusCode == 200) {

        List<dynamic> data =
        body['data'];

        return data
            .map<DatLichModel>((e) {

          return DatLichModel
              .fromJson(e);

        }).toList();
      }

      throw Exception(

        body['message'] ??
            'Lỗi tải lịch sử khám',
      );

    } catch (e) {

      throw Exception(
        e.toString(),
      );
    }
  }

  /// =========================
  /// ĐỔI LỊCH
  /// =========================
  static Future<bool> doiLich({

    required int id,

    required String ngayHen,

    required String gioHen,
  }) async {

    try {

      String? token =
      await getToken();

      final response = await http.put(

        Uri.parse(
          '$baseUrl/dat-lich/doi-lich/$id',
        ),

        headers: {

          'Accept':
          'application/json',

          'Authorization':
          'Bearer $token',
        },

        body: {

          'ngay_hen':
          ngayHen,

          'gio_hen':
          gioHen,
        },
      );

      final body =
      jsonDecode(response.body);

      if (response.statusCode == 200) {

        return true;
      }

      throw Exception(
        body['message'],
      );

    } catch (e) {

      throw Exception(
        e.toString(),
      );
    }
  }

  /// =========================
  /// ĐỔI DỊCH VỤ
  /// =========================
  static Future<bool> doiDichVu({

    required int id,

    required int dichVuId,

    required int bacSiId,
  }) async {

    try {

      String? token =
      await getToken();

      final response = await http.put(

        Uri.parse(
          '$baseUrl/dat-lich/doi-dich-vu/$id',
        ),

        headers: {

          'Accept':
          'application/json',

          'Authorization':
          'Bearer $token',
        },

        body: {

          'dich_vu_id':
          dichVuId.toString(),

          'bac_si_id':
          bacSiId.toString(),
        },
      );

      final body =
      jsonDecode(response.body);

      if (response.statusCode == 200) {

        return true;
      }

      throw Exception(
        body['message'],
      );

    } catch (e) {

      throw Exception(
        e.toString(),
      );
    }
  }

  /// =========================
  /// HỦY LỊCH
  /// =========================
  static Future<bool> huyLich(
      int id,
      ) async {

    try {

      String? token =
      await getToken();

      final response = await http.put(

        Uri.parse(
          '$baseUrl/dat-lich/huy/$id',
        ),

        headers: {

          'Accept':
          'application/json',

          'Authorization':
          'Bearer $token',
        },
      );

      final body =
      jsonDecode(response.body);

      if (response.statusCode == 200) {

        return true;
      }

      throw Exception(
        body['message'],
      );

    } catch (e) {

      throw Exception(
        e.toString(),
      );
    }
  }
}
