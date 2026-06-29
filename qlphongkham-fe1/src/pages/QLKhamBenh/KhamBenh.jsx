import React, { useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";

import PrintMedicalExam from "./PrintMedicalExam";
import PrintIndication from "./PrintIndication";

import PatientList from "./PatientList";
import ExaminationForm from "./ExaminationForm";
import ReminderModal from "./ReminderModal";
import FollowUpModal from "./FollowUpModal";

import useKhamBenh from "./useKhamBenh";
import useAppointmentReminder from "./useAppointmentReminder";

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
  } = useAppointmentReminder(filteredPatients);

  const printMedicalExam = useReactToPrint({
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
      printMedicalExam();

      window.setTimeout(() => {
        closeExamination();
      }, 300);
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
        <PatientList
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
        <ExaminationForm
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
          onPrint={printMedicalExam}
        />
      )}

      <ReminderModal
        open={showReminderModal}
        patient={reminderPatient}
        onClose={closeReminder}
        onAccept={handleReminderAccept}
      />

      <FollowUpModal
        open={showFollowUpModal}
        patient={selectedPatient}
        services={methodList}
        onClose={() => setShowFollowUpModal(false)}
        onCreated={loadData}
      />

      <div className="hidden">
        <PrintMedicalExam
          ref={printMedicalRef}
          prescription={prescription}
          patient={selectedPatient}
          symptoms={symptoms}
          conclusion={conclusion}
        />
      </div>

      <div className="hidden">
        <PrintIndication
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