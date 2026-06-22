class ViTienModel {

  final int id;

  final int taiKhoanId;

  final double soDu;

  final String? createdAt;

  final String? updatedAt;

  ViTienModel({

    required this.id,

    required this.taiKhoanId,

    required this.soDu,

    this.createdAt,

    this.updatedAt,
  });

  factory ViTienModel.fromJson(
      Map<String, dynamic> json) {

    return ViTienModel(

      id: json['id'] ?? 0,

      taiKhoanId:
      json['tai_khoan_id'] ?? 0,

      soDu: double.parse(
        json['so_du'].toString(),
      ),

      createdAt:
      json['created_at'],

      updatedAt:
      json['updated_at'],
    );
  }

  Map<String, dynamic> toJson() {

    return {

      "id": id,

      "tai_khoan_id":
      taiKhoanId,

      "so_du": soDu,

      "created_at":
      createdAt,

      "updated_at":
      updatedAt,
    };
  }
}