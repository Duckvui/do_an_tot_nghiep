class GiaoDichViModel {

  final int id;

  final double soTien;

  final String loai;

  final String trangThai;

  final String maGiaoDich;

  final String noiDung;

  final String createdAt;

  GiaoDichViModel({

    required this.id,

    required this.soTien,

    required this.loai,

    required this.trangThai,

    required this.maGiaoDich,

    required this.noiDung,

    required this.createdAt,
  });

  factory GiaoDichViModel.fromJson(
      Map<String, dynamic> json
      ) {

    return GiaoDichViModel(

      id:

      json['id'] ?? 0,

      soTien:

      double.tryParse(
        json['so_tien']
            .toString(),
      ) ?? 0,

      loai:

      json['loai']
          ?.toString() ??

      "",

      trangThai:

      json['trang_thai']
          ?.toString() ??

      "",

      maGiaoDich:

      json['ma_giao_dich']
          ?.toString() ??

      "",

      noiDung:

      json['noi_dung']
          ?.toString() ??

      "",

      createdAt:

      json['created_at']
          ?.toString() ??

      "",
    );
  }
}