import React, { useEffect, useState } from "react";
import { message } from "antd";
import { create } from "../../services/api";

export default function FollowUpModal({
  open,
  patient,
  services,
  onClose,
  onCreated,
}) {
  const [serviceId, setServiceId] = useState("");
  const [appointmentDate, setAppointmentDate] =
    useState("");
  const [appointmentTime, setAppointmentTime] =
    useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) {
      setServiceId("");
      setAppointmentDate("");
      setAppointmentTime("");
      setSubmitting(false);
    }
  }, [open]);

  if (!open || !patient) return null;

  const closeModal = () => {
    if (submitting) return;
    onClose();
  };

  const handleSubmit = async () => {
    if (!appointmentDate || !appointmentTime) {
      message.warning("Vui lòng chọn đầy đủ thời gian");
      return;
    }

    try {
      setSubmitting(true);

      await create("dat-lich/tai-kham", {
        tai_khoan_id: null,
        benh_nhan_id: patient.benh_nhan?.id,
        bac_si_id: patient.bac_si_id,
        dich_vu_id: serviceId || patient.dich_vu_id,
        phong_id: patient.phong_id,
        kham_benh_id: null,
        ngay_hen: appointmentDate,
        gio_hen: appointmentTime,
        loai_dat_lich: "tai_kham",
      });

      message.success("Đã tạo lịch tái khám");

      onClose();
      await onCreated?.();
    } catch (error) {
      console.error("CREATE FOLLOW-UP ERROR:", error);
      message.error("Không thể tạo lịch tái khám");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="follow-up-title"
        className="w-full max-w-[380px] rounded-2xl border border-slate-100 bg-white p-6 shadow-xl"
      >
        <div className="mb-6">
          <h2
            id="follow-up-title"
            className="text-xl font-bold text-slate-800"
          >
            Hẹn tái khám
          </h2>

          <p className="text-sm text-slate-400">
            {patient.benh_nhan?.ho_ten}
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="follow-up-service"
              className="mb-1 block text-xs font-bold text-slate-500"
            >
              Dịch vụ tái khám
            </label>

            <select
              id="follow-up-service"
              value={serviceId}
              onChange={(event) =>
                setServiceId(event.target.value)
              }
              className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm"
            >
              <option value="">Chọn dịch vụ</option>

              {services.map((service, index) => {
                const id =
                  typeof service === "object"
                    ? service.id
                    : index + 1;

                const name =
                  typeof service === "object"
                    ? service.ten_dich_vu
                    : service;

                return (
                  <option key={id} value={id}>
                    {name}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label
              htmlFor="follow-up-date"
              className="mb-1 block text-xs font-bold text-slate-500"
            >
              Chọn ngày
            </label>

            <input
              id="follow-up-date"
              type="date"
              value={appointmentDate}
              min={new Date().toISOString().slice(0, 10)}
              onChange={(event) =>
                setAppointmentDate(event.target.value)
              }
              className="h-10 w-full rounded-lg border border-slate-200 px-3"
            />
          </div>

          <div>
            <label
              htmlFor="follow-up-time"
              className="mb-1 block text-xs font-bold text-slate-500"
            >
              Chọn giờ
            </label>

            <input
              id="follow-up-time"
              type="time"
              value={appointmentTime}
              onChange={(event) =>
                setAppointmentTime(event.target.value)
              }
              className="h-10 w-full rounded-lg border border-slate-200 px-3"
            />
          </div>
        </div>

        <div className="mt-8 flex gap-2">
          <button
            type="button"
            onClick={closeModal}
            disabled={submitting}
            className="h-10 flex-1 rounded-lg bg-slate-100 disabled:opacity-60"
          >
            Hủy
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="h-10 flex-1 rounded-lg bg-blue-600 text-white disabled:opacity-60"
          >
            {submitting ? "Đang tạo..." : "Xác nhận"}
          </button>
        </div>
      </div>
    </div>
  );
}