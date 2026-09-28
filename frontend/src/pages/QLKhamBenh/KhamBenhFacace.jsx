import { khamBenhApi } from "./KhamBenhApi";

export class KhamBenhFacade {
  constructor(api) {
    this.api = api;
  }

  // Hook yêu cầu "lấy danh mục".
  // Facade tự gọi 4 API và chuẩn hóa dữ liệu.
  async layDanhMuc() {
    const [services, medicines, rooms, indicationRooms] =
      await Promise.all([
        this.api.layDichVu(),
        this.api.layThuoc(),
        this.api.layPhongKham(),
        this.api.layPhongChiDinh(),
      ]);

    return {
      methodList: services.map(
        (service) => service.ten_dich_vu
      ),

      medicineStock: medicines.map((medicine) => ({
        id: medicine.id,
        name: medicine.ten_thuoc,
        unit: medicine.don_vi,
      })),

      phongKhamList: rooms.filter(
        (room) => room.loai_phong === "kham"
      ),

      phongChiDinhList: indicationRooms,
    };
  }

  // Hook yêu cầu "lấy bệnh nhân".
  // Facade tự lấy hai nhóm rồi ghép lại.
  async layBenhNhan(phongId) {
    const [waiting, done] = await Promise.all([
      this.api.layBenhNhanChoKham(phongId),
      this.api.layBenhNhanDaKham(phongId),
    ]);

    return [...waiting, ...done];
  }

  // Facade quyết định khi nào cần gọi API chi tiết.
  async moPhieuKham(patient) {
    const hasOldExamination = [
      "hoan_thanh",
      "cho_phau_thuat",
      "da_thanh_toan",
    ].includes(patient.trang_thai);

    const detail = hasOldExamination
      ? await this.api.layChiTietKham(patient.id)
      : null;

    return {
      symptoms: detail?.trieu_chung || "",
      conclusion: detail?.ket_luan || "",
      teethData: detail?.teeth_data || {},
      prescription: detail?.don_thuoc || [],
      chiDinhPhongId: detail?.phong_chi_dinh_id || "",
    };
  }

  luuPhieuKham(patientId, payload) {
    return this.api.luuPhieuKham(patientId, payload);
  }
}

export const khamBenhFacade = new KhamBenhFacade(khamBenhApi);