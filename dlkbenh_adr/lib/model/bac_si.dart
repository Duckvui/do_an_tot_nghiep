class BacSiModel {

  final int id;

  final int taiKhoanId;

  final String hoTen;

  final String chuyenKhoa;

  final String? soDienThoai;

  BacSiModel({
    required this.id,
    required this.taiKhoanId,
    required this.hoTen,
    required this.chuyenKhoa,
    this.soDienThoai,
  });

  factory BacSiModel.fromJson(
      Map<String, dynamic> json) {

    return BacSiModel(

      id: json['id'] ?? 0,

      taiKhoanId:
      json['tai_khoan_id'] ?? 0,

      hoTen:
      json['ho_ten'] ?? '',

      chuyenKhoa:
      json['chuyen_khoa'] ?? '',

      soDienThoai:
      json['so_dien_thoai'],
    );
  }

  Map<String, dynamic> toJson() {

    return {

      "id": id,

      "tai_khoan_id": taiKhoanId,

      "ho_ten": hoTen,

      "chuyen_khoa": chuyenKhoa,

      "so_dien_thoai": soDienThoai,
    };
  }
}