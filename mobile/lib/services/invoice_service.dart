import 'package:dio/dio.dart';
import 'package:shared_preferences/shared_preferences.dart';

class InvoiceService {

  static const String baseUrl =
      "http://10.0.2.2:8000/api";

  final Dio _dio = Dio();

  InvoiceService() {

    _dio.interceptors.add(

      InterceptorsWrapper(

        onRequest: (options, handler) async {

          final prefs =
              await SharedPreferences.getInstance();

          String? token =
              prefs.getString('auth_token');

          if (token != null) {

            options.headers['Authorization'] =
                'Bearer $token';
          }

          options.headers['Accept'] =
              'application/json';

          return handler.next(options);
        },
      ),
    );
  }

  // =========================
  // LỊCH SỬ HÓA ĐƠN
  // =========================

  Future<dynamic> getPatientInvoices() async {

    try {

      final response =
          await _dio.get(

        '$baseUrl/hoa-don/lich-su-hoa-don',
      );

      return response.data;

    } on DioException catch (e) {

      print(
        "Lỗi hóa đơn: "
        "${e.response?.data}"
      );

      if (e.response != null) {

        return e.response!.data;
      }

      return {

        'success': false,

        'message':
            'Lỗi kết nối hệ thống.'
      };
    }
  }

  // =========================
  // CHI TIẾT HÓA ĐƠN
  // =========================

  Future<dynamic> getInvoiceDetail(
    int id,
  ) async {

    try {

      final response =
          await _dio.get(

        '$baseUrl/patient/invoices/$id',
      );

      return response.data;

    } on DioException catch (e) {

      print(
        "Lỗi chi tiết hóa đơn: "
        "${e.response?.data}"
      );

      if (e.response != null) {

        return e.response!.data;
      }

      return {

        'success': false,

        'message':
            'Lỗi kết nối hệ thống.'
      };
    }
  }
}