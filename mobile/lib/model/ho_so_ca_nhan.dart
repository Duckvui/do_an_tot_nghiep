class HoSoCaNhanModel {
  final String? hoTen;
  final String? avatarUrl;
  final String? soDienThoai;
  final String? ngaySinh;
  final String? gioiTinh;
  final String? diaChi;

  HoSoCaNhanModel({
    this.hoTen,
    this.avatarUrl,
    this.soDienThoai,
    this.ngaySinh,
    this.gioiTinh,
    this.diaChi,
  });

  factory HoSoCaNhanModel.fromJson(Map<String, dynamic> json) {
    return HoSoCaNhanModel(
      hoTen: json['ho_ten'],
      avatarUrl: json['avatar_url'], // 👈 FIX QUAN TRỌNG
      soDienThoai: json['so_dien_thoai'],
      ngaySinh: json['ngay_sinh']?.toString(),
      gioiTinh: json['gioi_tinh'],
      diaChi: json['dia_chi'],
    );
  }
}