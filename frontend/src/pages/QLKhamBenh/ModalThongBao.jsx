import React from "react";

export default function ModalThongBao({
  open,
  patient,
  onClose,
  onAccept,
}) {
  if (!open || !patient) return null;

  const patientName =
    patient.benh_nhan?.ho_ten || "Bệnh nhân";

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reminder-title"
        className="w-full max-w-[380px] rounded-2xl bg-white p-6 shadow-xl"
      >
        <h2
          id="reminder-title"
          className="mb-2 text-xl font-bold text-slate-800"
        >
          Bệnh nhân tới giờ khám
        </h2>

        <p className="mb-1 font-semibold text-slate-700">
          {patientName}
        </p>

        <p className="mb-5 text-sm text-slate-500">
          Giờ hẹn: {patient.gio_hen || "Chưa cập nhật"}
        </p>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-10 flex-1 rounded-xl bg-slate-200 font-semibold text-slate-700 hover:bg-slate-300"
          >
            Đóng
          </button>

          <button
            type="button"
            onClick={() => onAccept(patient)}
            className="h-10 flex-1 rounded-xl bg-blue-600 font-semibold text-white hover:bg-blue-700"
          >
            Tiếp nhận
          </button>
        </div>
      </div>
    </div>
  );
}