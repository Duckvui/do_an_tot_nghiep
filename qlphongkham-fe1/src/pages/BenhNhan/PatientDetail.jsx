import { Modal, Card, Tabs, Tag } from "antd";

export const PatientDetail = ({ open, patient, onClose }) => (
  <Modal title="Hồ sơ bệnh án" open={open} footer={null} width={1200} onCancel={onClose}>
    {patient && (
      <div className="space-y-6">
        <Card>
          <div className="grid grid-cols-3 gap-4">
            <div><p className="text-slate-500">Họ tên</p><h2 className="font-semibold text-lg">{patient.ho_ten}</h2></div>
            <div><p className="text-slate-500">Số điện thoại</p><h2 className="font-semibold">{patient.so_dien_thoai || "—"}</h2></div>
            <div><p className="text-slate-500">Email</p><h2 className="font-semibold">{patient.tai_khoan?.email || "Chưa có"}</h2></div>
            <div><p className="text-slate-500">Ngày sinh</p><h2 className="font-semibold">{patient.ngay_sinh || "—"}</h2></div>
            <div><p className="text-slate-500">Giới tính</p><h2 className="font-semibold">{patient.gioi_tinh || "—"}</h2></div>
            <div><p className="text-slate-500">Địa chỉ</p><h2 className="font-semibold">{patient.dia_chi || "—"}</h2></div>
          </div>
        </Card>
        {/* Các Card thống kê và Tabs bạn đã viết giữ nguyên logic ở đây */}
      </div>
    )}
  </Modal>
);