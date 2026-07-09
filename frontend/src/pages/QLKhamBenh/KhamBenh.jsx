import React, { useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";

import PrintablePrescription from "./InDonThuoc";
import PrintableIndication from "./InChiDinh";

import DanhSachBenhNhan from "./DanhSachBenhNhan";
import FormKhamBenh from "./FormKhamBenh";
import ModalThongBao from "./ModalThongBao";
import ModalTaiKham from "./ModalTaiKham";

import useKhamBenh from "./useKhamBenh";
import ThongBaoLichKham from "./ThongBaoLichKham";

export default function DoctorDashboard() {
  const printMedicalRef = useRef(null);
  const printIndicationRef = useRef(null);

  const [showFollowUpModal, setShowFollowUpModal] =
    useState(false);

  const examination = useKhamBenh();

  const {
    loading,
    filteredPatients,
    phongKhamList,
    phongChiDinhList,
    methodList,
    medicineStock,

    selectedRoomId,
    setSelectedRoomId,
    statusFilter,
    setStatusFilter,

    selectedPatient,
    isExamining,
    isLocked,

    symptoms,
    setSymptoms,
    conclusion,
    setConclusion,
    teethData,
    prescription,
    setPrescription,
    chiDinhPhongId,
    setChiDinhPhongId,

    loadData,
    startExamining,
    closeExamination,
    toggleToothDetail,
    updatePrescription,
    saveExamination,
  } = examination;

  const {
    reminderPatient,
    showReminderModal,
    closeReminder,
  } = ThongBaoLichKham(filteredPatients);

  const printPrescription = useReactToPrint({
    contentRef: printMedicalRef,
  });

  const printIndication = useReactToPrint({
    contentRef: printIndicationRef,
  });

  const handleReminderAccept = async (patient) => {
    closeReminder();
    await startExamining(patient);
  };

  const handleComplete = async () => {
    const saved = await saveExamination("hoan_thanh");

    if (!saved) return;

    window.setTimeout(() => {
      printPrescription();

      window.setTimeout(() => {
        printIndication();
      }, 1000);
    }, 300);
  };

  const handleSaveIndication = async () => {
    const saved = await saveExamination("cho_phau_thuat");

    if (!saved) return;

    window.setTimeout(() => {
      printIndication();
    }, 300);
  };

  const selectedIndicationRoom =
    phongChiDinhList.find(
      (room) =>
        String(room.id) === String(chiDinhPhongId)
    );

  return (
    <>
      {!isExamining ? (
        <DanhSachBenhNhan
          loading={loading}
          patients={filteredPatients}
          rooms={phongKhamList}
          selectedRoomId={selectedRoomId}
          statusFilter={statusFilter}
          onRoomChange={setSelectedRoomId}
          onStatusChange={setStatusFilter}
          onRefresh={loadData}
          onSelectPatient={startExamining}
        />
      ) : (
        <FormKhamBenh
          patient={selectedPatient}
          isLocked={isLocked}
          symptoms={symptoms}
          onSymptomsChange={setSymptoms}
          conclusion={conclusion}
          onConclusionChange={setConclusion}
          teethData={teethData}
          onToggleTooth={toggleToothDetail}
          prescription={prescription}
          setPrescription={setPrescription}
          onUpdatePrescription={updatePrescription}
          methodList={methodList}
          medicineStock={medicineStock}
          indicationRooms={phongChiDinhList}
          indicationRoomId={chiDinhPhongId}
          onIndicationRoomChange={setChiDinhPhongId}
          onBack={closeExamination}
          onSaveIndication={handleSaveIndication}
          onComplete={handleComplete}
          onOpenFollowUp={() =>
            setShowFollowUpModal(true)
          }
          onPrint={printPrescription}
        />
      )}

      <ModalThongBao
        open={showReminderModal}
        patient={reminderPatient}
        onClose={closeReminder}
        onAccept={handleReminderAccept}
      />

      <ModalTaiKham
        open={showFollowUpModal}
        patient={selectedPatient}
        services={methodList}
        onClose={() => setShowFollowUpModal(false)}
        onCreated={loadData}
      />

      <div className="fixed left-[-10000px] top-0 bg-white">
        <PrintablePrescription
          ref={printMedicalRef}
          prescription={prescription}
          patient={selectedPatient}
          symptoms={symptoms}
          conclusion={conclusion}
        />
      </div>

      <div className="fixed left-[-10000px] top-0 bg-white">
        <PrintableIndication
          ref={printIndicationRef}
          patient={selectedPatient}
          symptoms={symptoms}
          conclusion={conclusion}
          teethData={teethData}
          phong={selectedIndicationRoom}
        />
      </div>
    </>
  );
}
