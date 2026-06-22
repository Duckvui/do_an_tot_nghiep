class DichVuModel {

  final int id;

  final String tenDichVu;

  final double gia;

  final String? moTa;

  DichVuModel({
    required this.id,
    required this.tenDichVu,
    required this.gia,
    this.moTa,
  });

  factory DichVuModel.fromJson(
      Map<String, dynamic> json) {

    return DichVuModel(

      id: json['id'] ?? 0,

      tenDichVu:
      json['ten_dich_vu'] ?? '',

      gia: double.parse(
        json['gia'].toString(),
      ),

      moTa: json['mo_ta'],
    );
  }

  Map<String, dynamic> toJson() {

    return {

      "id": id,

      "ten_dich_vu": tenDichVu,

      "gia": gia,

      "mo_ta": moTa,
    };
  }
}