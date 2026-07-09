import '../model/bac_si.dart';
import '../model/dich_vu.dart';
import '../model/dat_lich.dart';
import 'ApiService.dart';

class BookAppointmentService {

  final ApiService _api =
  ApiService();
Future<List<DatLichModel>> getLichDatConTrong(
    String ngayHen,
    int bacSiId,
) async {
  try {
    final response = await _api.get(
      "lich-dat-da-co-san?bac_si_id=$bacSiId&ngay_hen=$ngayHen",
    );

    print(response);

    if (response["success"] == true) {
      return (response["data"] as List)
          .map((e) => DatLichModel.fromJson(e))
          .toList();
    }

    return [];
  } catch (e) {
    print("Lỗi API: $e");
    return [];
  }
}

  // =========================
  // BÁC SĨ
  // =========================
  Future<List<BacSiModel>>
  getDoctors() async {

    try {

      final response =

      await _api.get(
        "public/bac-si",
      );

      print(
        "DOCTORS:",
      );

      print(response);

      if (response == null) {
        return [];
      }

      List data =

      response is List

          ?

      response

          :

      response['data'] ?? [];

      return List<BacSiModel>.from(

        data.map(

              (x) => BacSiModel.fromJson(x),
        ),
      );

    } catch (e) {

      print(
        "LỖI BÁC SĨ:",
      );

      print(e);

      return [];
    }
  }

  // =========================
  // DỊCH VỤ
  // =========================
Future<List<DichVuModel>> getServices() async {

  try {

    final responses = await Future.wait([

      _api.get("dich-vu/kham-tong-quat"),

      _api.get("dich-vu/tham-my"),

    ]);

    final khamTongQuat = responses[0] ?? [];

    final thamMy = responses[1] ?? [];

    final List allData = [

      ...(khamTongQuat is List ? khamTongQuat : []),

      ...(thamMy is List ? thamMy : [])

    ];

    return List<DichVuModel>.from(

      allData.map(

        (x) => DichVuModel.fromJson(x),
      ),
    );

  } catch (e) {

    print("LỖI DỊCH VỤ:");

    print(e);

    return [];
  }
}

  // =========================
  // ĐẶT LỊCH
  // =========================
 Future<dynamic> createAppointment(
  DatLichModel model,
) async {

  try {

    final response = await _api.post(
      "dat-lich",
      model.toJson(),
    );

    print("CREATE APPOINTMENT RESPONSE:");
    print(response);

    return response;

  } catch (e) {

    print("LỖI ĐẶT LỊCH:");
    print(e);

    return {
      "success": false,
      "message": e.toString(),
    };
  }
}
}