class TaiKhoanModel {
  final String? username;
  final String? email;
  final String? vaiTro;

  TaiKhoanModel({
    this.username,
    this.email,
    this.vaiTro,
  });

  factory TaiKhoanModel.fromJson(Map<String, dynamic> json) {
    return TaiKhoanModel(
      username: json['username'],
      email: json['email'],
      vaiTro: json['vai_tro'],
    );
  }
}