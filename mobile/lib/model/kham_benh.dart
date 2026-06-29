class KhamBenhModel {
  final int id;

  final String chanDoan;

  final String ketLuan;

  final String? ghiChu;

  KhamBenhModel({
    required this.id,
    required this.chanDoan,
    required this.ketLuan,
    this.ghiChu,
  });

  factory KhamBenhModel.fromJson(
    Map<String, dynamic> json,
  ) {
    return KhamBenhModel(
      id: json['id'] ?? 0,

      chanDoan: json['chan_doan'] ?? '',

      ketLuan: json['ket_luan'] ?? '',

      ghiChu: json['ghi_chu'],
    );
  }
}