import { useCallback, useEffect, useMemo, useState } from "react";
import { message } from "antd";
import { getAll, update } from "../../services/api";

export default function useKhamBenh() {
  const [loading, setLoading] = useState(true);
  const [allPatients, setAllPatients] = useState([]);
  const [phongKhamList, setPhongKhamList] = useState([]);
  const [phongChiDinhList, setPhongChiDinhList] = useState([]);
  const [methodList, setMethodList] = useState([]);
  const [medicineStock, setMedicineStock] = useState([]);

  const [selectedRoomId, setSelectedRoomId] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isExamining, setIsExamining] = useState(false);

  const [symptoms, setSymptoms] = useState("");
  const [conclusion, setConclusion] = useState("");
  const [teethData, setTeethData] = useState({});
  const [prescription, setPrescription] = useState([]);
  const [chiDinhPhongId, setChiDinhPhongId] = useState("");

  const isLocked =
    selectedPatient?.trang_thai === "hoan_thanh" ||
    selectedPatient?.trang_thai === "da_thanh_toan";

  const loadData = useCallback(async () => {
    try {
      setLoading(true);

      const roomId = selectedRoomId || 1;

      const [
        waitingPatients,
        donePatients,
        services,
        medicines,
        rooms,
        indicationRooms,
      ] = await Promise.all([
        getAll(`tiep-don/cho-kham?phong_id=${roomId}`),
        getAll(`tiep-don/da-kham?phong_id=${roomId}`),
        getAll("dichvu"),
        getAll("thuoc"),
        getAll("phong-kham"),
        getAll("phong-chi-dinh"),
      ]);

      setAllPatients([...waitingPatients, ...donePatients]);
      setPhongChiDinhList(indicationRooms);

      setMethodList(
        services.map((service) => service.ten_dich_vu)
      );

      setMedicineStock(
        medicines.map((medicine) => ({
          id: medicine.id,
          name: medicine.ten_thuoc,
          unit: medicine.don_vi,
        }))
      );

      const examinationRooms = rooms.filter(
        (room) => room.loai_phong === "kham"
      );

      setPhongKhamList(examinationRooms);

      if (!selectedRoomId && examinationRooms.length > 0) {
        setSelectedRoomId(examinationRooms[0].id);
      }
    } catch (error) {
      console.error("LOAD ERROR:", error);
      message.error("Không thể tải dữ liệu khám bệnh");
    } finally {
      setLoading(false);
    }
  }, [selectedRoomId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredPatients = useMemo(() => {
    return allPatients.filter((patient) => {
      const matchesRoom =
        String(patient.phong_id) === String(selectedRoomId);

      if (!matchesRoom) return false;

      if (statusFilter === "waiting") {
        return patient.trang_thai === "cho_kham";
      }

      if (statusFilter === "done") {
        return patient.trang_thai === "hoan_thanh";
      }

      return true;
    });
  }, [allPatients, selectedRoomId, statusFilter]);

  const resetExamination = () => {
    setSymptoms("");
    setConclusion("");
    setTeethData({});
    setPrescription([]);
    setChiDinhPhongId("");
  };

  const startExamining = async (patient) => {
    try {
      resetExamination();

      const hasOldExamination = [
        "hoan_thanh",
        "cho_phau_thuat",
        "da_thanh_toan",
      ].includes(patient.trang_thai);

      if (hasOldExamination) {
        const detail = await getAll(
          `kham-benh/chi-tiet/${patient.id}`
        );

        setSymptoms(detail?.trieu_chung || "");
        setConclusion(detail?.ket_luan || "");
        setTeethData(detail?.teeth_data || {});
        setPrescription(detail?.don_thuoc || []);
        setChiDinhPhongId(detail?.phong_chi_dinh_id || "");
      }

      setSelectedPatient(patient);
      setIsExamining(true);
    } catch (error) {
      console.error("START ERROR:", error);
      message.error("Không thể tải dữ liệu khám");
    }
  };

  const closeExamination = () => {
    setIsExamining(false);
    setSelectedPatient(null);
    resetExamination();
  };

  const toggleToothDetail = (toothId, value, type) => {
    setTeethData((previousData) => {
      const tooth = previousData[toothId] || {
        diseases: [],
        methods: [],
      };

      const currentValues = tooth[type] || [];

      const nextValues = currentValues.includes(value)
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value];

      return {
        ...previousData,
        [toothId]: {
          ...tooth,
          [type]: nextValues,
        },
      };
    });
  };

  const updatePrescription = (index, field, value) => {
    setPrescription((currentPrescription) =>
      currentPrescription.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  const saveExamination = async (status) => {
    if (!selectedPatient) return false;

    if (isLocked) {
      message.warning(
        "Phiếu khám đã hoàn thành, chỉ được phép xem"
      );

      return false;
    }

    try {
      const selectedIndicationRoom = phongChiDinhList.find(
        (room) => String(room.id) === String(chiDinhPhongId)
      );

      const payload = {
        tiep_don_id: selectedPatient.id,
        benh_nhan_id: selectedPatient.benh_nhan_id,
        trieu_chung: symptoms,
        ket_luan: conclusion,
        trang_thai_moi: status,
        teeth_data: teethData,
        phong_chi_dinh_id: chiDinhPhongId || null,
        bac_si_chi_dinh:
          selectedIndicationRoom?.bac_si_id || null,

        don_thuoc: prescription.map((item) => ({
          id: item.id,
          quantity: item.quantity || item.dosage || 1,
          instruction: item.instruction || "",
        })),
      };

      await update(
        "kham-benh/hoan-thanh",
        selectedPatient.id,
        payload
      );

      message.success("Lưu khám thành công!");
      await loadData();

      return true;
    } catch (error) {
      console.error("SAVE ERROR:", error);
      message.error("Không thể lưu phiếu khám");

      return false;
    }
  };

  return {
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
  };
}