import React, { useState } from "react";
import MedicineModal from "../../components/MedicineModel";
import ToothChart from "../../components/ToothChart";
import PrescriptionList from "../../components/PrescriptionList";
import DiagnosisTable from "../../components/DiagnosisTable";

const DISEASE_LIST = [
  "Sâu răng",
  "Viêm tủy",
  "Viêm quanh răng",
  "Mất răng",
  "Răng lung lay",
  "Cao răng",
];

export default function ExaminationForm({
  patient,
  isLocked,

  symptoms,
  onSymptomsChange,
  conclusion,
  onConclusionChange,

  teethData,
  onToggleTooth,

  prescription,
  setPrescription,
  onUpdatePrescription,

  methodList,
  medicineStock,
  indicationRooms,
  indicationRoomId,
  onIndicationRoomChange,

  onBack,
  onSaveIndication,
  onComplete,
  onOpenFollowUp,
  onPrint,
}) {
  const [activeTooth, setActiveTooth] = useState(null);
  const [showMedicineModal, setShowMedicineModal] =
    useState(false);

  const addMedicine = (medicine) => {
    setPrescription((currentPrescription) => [
      ...currentPrescription,
      {
        ...medicine,
        quantity: medicine.dosage || 1,
        dosage: medicine.dosage || 1,
        instruction: medicine.instruction || "",
      },
    ]);

    setShowMedicineModal(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <header className="mb-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Khám bệnh nha khoa
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            {patient?.benh_nhan?.ho_ten}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onBack}
            className="rounded-xl bg-slate-200 px-4 py-2 text-sm font-semibold hover:bg-slate-300"
          >
            Quay lại
          </button>

          <button
            type="button"
            disabled={isLocked}
            onClick={onSaveIndication}
            className="rounded-xl bg-yellow-500 px-4 py-2 text-sm font-semibold text-white hover:bg-yellow-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Chỉ định
          </button>

          <button
            type="button"
            disabled={isLocked}
            onClick={onComplete}
            className="rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Hoàn thành
          </button>

          <button
            type="button"
            onClick={onOpenFollowUp}
            className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600"
          >
            Hẹn tái khám
          </button>

          {isLocked && (
            <button
              type="button"
              onClick={onPrint}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              In phiếu khám
            </button>
          )}
        </div>
      </header>

      <section className="mb-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <label
            htmlFor="indication-room"
            className="whitespace-nowrap text-sm font-semibold text-slate-700"
          >
            Phòng chỉ định
          </label>

          <select
            id="indication-room"
            value={indicationRoomId}
            disabled={isLocked}
            onChange={(event) =>
              onIndicationRoomChange(event.target.value)
            }
            className="h-10 flex-1 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:ring-2 focus:ring-yellow-500 disabled:bg-slate-100"
          >
            <option value="">Chọn phòng</option>

            {indicationRooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.ten_phong}
              </option>
            ))}
          </select>
        </div>
      </section>

      <main className="flex items-start gap-4">
        <div className="min-w-0 flex-1 space-y-4">
          <TextAreaSection
            title="Triệu chứng"
            placeholder="Nhập triệu chứng..."
            value={symptoms}
            disabled={isLocked}
            onChange={onSymptomsChange}
          />

          <fieldset
            disabled={isLocked}
            className="min-w-0 disabled:opacity-75"
          >
            <ToothChart
              teethData={teethData}
              activeTooth={activeTooth}
              setActiveTooth={setActiveTooth}
              toggleToothDetail={onToggleTooth}
              diseaseList={DISEASE_LIST}
              methodList={methodList}
            />
          </fieldset>

          <DiagnosisTable teethData={teethData} />

          <TextAreaSection
            title="Kết luận"
            placeholder="Nhập kết luận..."
            value={conclusion}
            disabled={isLocked}
            onChange={onConclusionChange}
          />
        </div>

        <aside className="w-[420px] shrink-0">
          <PrescriptionList
            prescription={prescription}
            setPrescription={setPrescription}
            updatePrescription={onUpdatePrescription}
            onOpenModal={() => setShowMedicineModal(true)}
            printMedicalExam={onPrint}
            disabled={isLocked}
          />
        </aside>
      </main>

      <MedicineModal
        show={showMedicineModal}
        onClose={() => setShowMedicineModal(false)}
        onAdd={addMedicine}
        medicineStock={medicineStock}
      />
    </div>
  );
}

function TextAreaSection({
  title,
  value,
  placeholder,
  disabled,
  onChange,
}) {
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-bold text-slate-800">
        {title}
      </h2>

      <textarea
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        className="w-full rounded-2xl border border-slate-200 p-4 text-sm outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-slate-100"
        placeholder={placeholder}
      />
    </section>
  );
}