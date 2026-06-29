import '../model/tai_khoan.dart';
import '../model/ho_so_ca_nhan.dart';
import 'ApiService.dart';

class ProfileService {
  final ApiService _api = ApiService();

  Future<Map<String, dynamic>?> getCompleteProfile() async {
    final data = await _api.get("me");

    if (data == null) return null;

    return {
      "tai_khoan": TaiKhoanModel.fromJson(data),
      "ho_so": HoSoCaNhanModel.fromJson(data),
    };
  }
}