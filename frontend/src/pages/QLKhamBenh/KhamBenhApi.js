import { getAll, update } from "../../services/api";

export const khamBenhApi = {
  layBenhNhanChoKham(phongId) {
    return getAll(
      `tiep-don/cho-kham?phong_id=${encodeURIComponent(phongId)}`
    );
  },

  layBenhNhanDaKham(phongId) {
    return getAll(
      `tiep-don/da-kham?phong_id=${encodeURIComponent(phongId)}`
    );
  },

  layDichVu() {
    return getAll("dichvu");
  },

  layThuoc() {
    return getAll("thuoc");
  },

  layPhongKham() {
    return getAll("phong-kham");
  },

  layPhongChiDinh() {
    return getAll("phong-chi-dinh");
  },

  layChiTietKham(patientId) {
    return getAll(`kham-benh/chi-tiet/${patientId}`);
  },

  luuPhieuKham(patientId, payload) {
    return update("kham-benh/hoan-thanh", patientId, payload);
  },
};