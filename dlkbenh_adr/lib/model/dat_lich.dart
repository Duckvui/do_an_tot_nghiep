class DatLichModel {

  final int? id;

  final int benhNhanId;

  final int? bacSiId;

  final int? dichVuId;

  final String ngayHen;

  final String gioHen;

  final String? tinhTrang;

  final String? ghiChu;

  // =========================
  // PAYMENT
  // =========================
  final String? hinhThucThanhToan;

  final String? trangThaiThanhToan;

  final double? soTien;

  DatLichModel({

    this.id,

    required this.benhNhanId,

    this.bacSiId,

    this.dichVuId,

    required this.ngayHen,

    required this.gioHen,

    this.tinhTrang,

    this.ghiChu,

    // PAYMENT
    this.hinhThucThanhToan,

    this.trangThaiThanhToan,

    this.soTien,
  });

  factory DatLichModel.fromJson(
      Map<String, dynamic> json) {

    return DatLichModel(

      id:
      json['id'],

      benhNhanId:
      json['benh_nhan_id'] ?? 0,

      bacSiId:
      json['bac_si_id'],

      dichVuId:
      json['dich_vu_id'],

      ngayHen:
      json['ngay_hen'] ?? '',

      gioHen:
      json['gio_hen'] ?? '',

      tinhTrang:
      json['tinh_trang'],

      ghiChu:
      json['ghi_chu'],

      // PAYMENT
      hinhThucThanhToan:

      json[
      'hinh_thuc_thanh_toan'
      ],

      trangThaiThanhToan:

      json[
      'trang_thai_thanh_toan'
      ],

      soTien:

      double.tryParse(

        json['so_tien']
            .toString(),
      ) ?? 0,
    );
  }

  Map<String, dynamic> toJson() {

    return {

      "id":
      id,

      "benh_nhan_id":
      benhNhanId,

      "bac_si_id":
      bacSiId,

      "dich_vu_id":
      dichVuId,

      "ngay_hen":
      ngayHen,

      "gio_hen":
      gioHen,

      "tinh_trang":
      tinhTrang,

      "ghi_chu":
      ghiChu,

      // PAYMENT
      "hinh_thuc_thanh_toan":
      hinhThucThanhToan,

      "trang_thai_thanh_toan":
      trangThaiThanhToan,

      "so_tien":
      soTien,
    };
  }
}