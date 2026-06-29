import { useEffect, useState } from "react";
import { notification } from "antd";

export default function useAppointmentReminder(patients) {
  const [reminderPatient, setReminderPatient] = useState(null);
  const [showReminderModal, setShowReminderModal] =
    useState(false);

  useEffect(() => {
    const checkAppointments = () => {
      const now = new Date();

      const currentMinutes =
        now.getHours() * 60 + now.getMinutes();

      patients.forEach((patient) => {
        if (!patient.gio_hen) return;

        const [hours, minutes] = patient.gio_hen
          .split(":")
          .map(Number);

        if (
          Number.isNaN(hours) ||
          Number.isNaN(minutes)
        ) {
          return;
        }

        const appointmentMinutes =
          hours * 60 + minutes;

        const difference =
          appointmentMinutes - currentMinutes;

        if (difference < 0 || difference > 3) {
          return;
        }

        const storageKey =
          `appointment-reminder-${patient.id}`;

        if (sessionStorage.getItem(storageKey)) {
          return;
        }

        const patientName =
          patient.benh_nhan?.ho_ten || "Bệnh nhân";

        notification.info({
          message: "Lịch khám sắp tới",
          description:
            `${patient.gio_hen} - ${patientName} sắp tới khám`,
          placement: "topRight",
        });

        setReminderPatient(patient);
        setShowReminderModal(true);
        sessionStorage.setItem(storageKey, "1");
      });
    };

    // Kiểm tra ngay khi danh sách thay đổi.
    checkAppointments();

    const intervalId = window.setInterval(
      checkAppointments,
      60_000
    );

    return () => window.clearInterval(intervalId);
  }, [patients]);

  const closeReminder = () => {
    setShowReminderModal(false);
    setReminderPatient(null);
  };

  return {
    reminderPatient,
    showReminderModal,
    closeReminder,
  };
}