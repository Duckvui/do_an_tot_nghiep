import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { message } from "antd";
import { khamBenhFacade } from "./KhamBenhFacace";

export default function useKhamBenh() {
  const [loadingCatalogs, setLoadingCatalogs] = useState(true);
  const [loadingPatients, setLoadingPatients] = useState(false);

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

  const activeRoomRef = useRef("");
  const patientRequestRef = useRef(0);
  const examinationRequestRef = useRef(0);

  const loading = loadingCatalogs || loadingPatients;
  const isLocked = selectedPatient?.trang_thai === "da_thanh_toan";

  // 1. Tải danh mục khi mở màn hình.
  useEffect(() => {
    let ignore = false;

    const loadCatalogs = async () => {
      setLoadingCatalogs(true);

      try {
        const data = await khamBenhFacade.layDanhMuc();

        if (ignore) return;

        setMethodList(data.methodList);
        setMedicineStock(data.medicineStock);
        setPhongKhamList(data.phongKhamList);
        setPhongChiDinhList(data.phongChiDinhList);

        setSelectedRoomId(
          (currentRoomId) =>
            currentRoomId || data.phongKhamList[0]?.id || ""
        );
      } catch (error) {
        if (ignore) return;

        console.error("LOAD CATALOGS ERROR:", error);
        message.error("Không thể tải danh mục khám bệnh");
      } finally {
        if (!ignore) {
          setLoadingCatalogs(false);
        }
      }
    };

    loadCatalogs();

    return () => {
      ignore = true;
    };
  }, []);

  // 2. Chỉ tải bệnh nhân của phòng hiện tại.
  const loadData = useCallback(async () => {
    const roomId = activeRoomRef.current;

    if (!roomId) return;

    const requestId = ++patientRequestRef.current;

    setLoadingPatients(true);

    try {
      const patients = await khamBenhFacade.layBenhNhan(roomId);

      // Bỏ qua kết quả nếu đã có lần tải mới hơn.
      if (requestId !== patientRequestRef.current) return;

      setAllPatients(patients);
    } catch (error) {
      if (requestId !== patientRequestRef.current) return;

      console.error("LOAD PATIENTS ERROR:", error);
      message.error("Không thể tải danh sách bệnh nhân");
    } finally {
      if (requestId === patientRequestRef.current) {
        setLoadingPatients(false);
      }
    }
  }, []);

  // 3. Đổi phòng thì chỉ tải lại bệnh nhân.
  useEffect(() => {
    activeRoomRef.current = selectedRoomId;
    setAllPatients([]);

    if (selectedRoomId) {
      loadData();
    } else {
      setLoadingPatients(false);
    }

    return () => {
      patientRequestRef.current += 1;
      activeRoomRef.current = "";
    };
  }, [selectedRoomId, loadData]);

  // Bỏ qua kết quả tải phiếu khám nếu đã rời màn hình.
  useEffect(() => {
    return () => {
      examinationRequestRef.current += 1;
    };
  }, []);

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

  // 4. Facade quyết định có cần lấy phiếu cũ hay không.
  const startExamining = async (patient) => {
    const requestId = ++examinationRequestRef.current;

    try {
      const data = await khamBenhFacade.moPhieuKham(patient);

      if (requestId !== examinationRequestRef.current) return;

      setSymptoms(data.symptoms);
      setConclusion(data.conclusion);
      setTeethData(data.teethData);
      setPrescription(data.prescription);
      setChiDinhPhongId(data.chiDinhPhongId);

      setSelectedPatient(patient);
      setIsExamining(true);
    } catch (error) {
      if (requestId !== examinationRequestRef.current) return;

      console.error("START ERROR:", error);
      message.error("Không thể tải dữ liệu khám");
    }
  };

  const closeExamination = () => {
    // Không để request đang chạy mở lại phiếu đã đóng.
    examinationRequestRef.current += 1;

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

  // 5. Lưu qua Facade, sau đó chỉ tải lại bệnh nhân.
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

      await khamBenhFacade.luuPhieuKham(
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