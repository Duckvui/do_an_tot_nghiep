import React, { useState, useEffect } from 'react';
import { message ,notification} from 'antd';
import MedicineModal from '../../components/MedicineModel';
import ToothChart from '../../components/ToothChart';
import PrescriptionList from '../../components/PrescriptionList';
import DiagnosisTable from '../../components/DiagnosisTable';
import PrintMedicalExam from './PrintMedicalExam';
import PrintIndication from './PrintIndication';
import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';

import {
  getAll,
  update,
  create,
} from '../../services/api';

const DoctorDashboard = () => {

  const [phongChiDinhList, setPhongChiDinhList] =
  useState([]);

const [chiDinhPhongId, setChiDinhPhongId] =
  useState("");
  const printRef = useRef();
  const [allPatients, setAllPatients] =
    useState([]);
const [indication, setIndication] =
  useState("");
  const [loading, setLoading] =
    useState(true);

  const [methodList, setMethodList] =
    useState([]);

  const [medicineStock, setMedicineStock] =
    useState([]);

  const [phongKhamList, setPhongKhamList] =
    useState([]);
  const diseaseList = [

    "Sâu men",
    "Sâu ngà",
    "Viêm tủy",
    "Viêm lợi",
    "Răng khôn lệch"
  ];
  const [selectedRoomId, setSelectedRoomId] =
    useState("");

  const [selectedPatient, setSelectedPatient] =
    useState(null);

  const [isExamining, setIsExamining] =
    useState(false);

  const [showStockModal, setShowStockModal] =
    useState(false);

  const [statusFilter, setStatusFilter] =
    useState('all');
const [

selectedTaiKhamService,

setSelectedTaiKhamService

] = useState("");

  const [selectedProcedureRoom, setSelectedProcedureRoom] =
  useState("");

const [doctorPerform, setDoctorPerform] =
  useState(null);
  const [teethData, setTeethData] =
    useState({});

  const [activeTooth, setActiveTooth] =
    useState(null);

  const [prescription, setPrescription] =
    useState([]);

  const [symptoms, setSymptoms] =
    useState("");

  const [conclusion, setConclusion] =
    useState("");
const [openTaiKham, setOpenTaiKham] =
  useState(false);

const [ngayTaiKham, setNgayTaiKham] =
  useState("");

const [gioTaiKham, setGioTaiKham] =
  useState("");
const [showReminderModal, setShowReminderModal] =
  useState(false);

const [reminderPatient, setReminderPatient] =
  useState(null);
  const isLocked =
  selectedPatient?.trang_thai === "hoan_thanh" ||
  selectedPatient?.trang_thai === "da_thanh_toan";
  /**
   * =========================
   * LOAD DATA
   * =========================
   */
  const printMedicalExam =
  useReactToPrint({

    contentRef: printRef

  });
  const indicationPrintRef =
  useRef();
  const printIndication =
  useReactToPrint({

    contentRef:
      indicationPrintRef

  });
  const loadData = async () => {

    try {

      setLoading(true);

      const [

        responseWaitingPatients,
        responseDonePatients,
        responseDichVu,
        responseThuoc,
        responsePhong,
        responsePhongChiDinh,

      ] = await Promise.all([

        getAll(
          `tiep-don/cho-kham?phong_id=${selectedRoomId || 1}`
        ),

        getAll(
          `tiep-don/da-kham?phong_id=${selectedRoomId || 1}`
        ),

        getAll('dichvu'),

        getAll('thuoc'),

        getAll('phong-kham'),

        getAll('phong-chi-dinh')
      ]);

      setAllPatients([

        ...responseWaitingPatients,

        ...responseDonePatients
      ]);
      console.log(responsePhongChiDinh);

      setPhongChiDinhList(
        responsePhongChiDinh
      );
      setMethodList(

        responseDichVu.map(

          dichVu => dichVu.ten_dich_vu
        )
      );

      setMedicineStock(

        responseThuoc.map(thuoc => ({

          id: thuoc.id,

          name: thuoc.ten_thuoc,

          unit: thuoc.don_vi
        }))
      );

      const danhSachPhongKham =

        responsePhong.filter(

          phong => phong.loai_phong === 'kham'
        );

      setPhongKhamList(
        danhSachPhongKham
      );

      if (

        danhSachPhongKham.length > 0

        &&

        !selectedRoomId

      ) {

        setSelectedRoomId(

          danhSachPhongKham[0].id
        );
      }

    } catch (error) {

      console.error(
        'LOAD ERROR:',
        error
      );

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    loadData();

  }, [selectedRoomId]);

  /**
   * =========================
   * FILTER
   * =========================
   */

  const filteredPatients =

    allPatients.filter(patient => {

      const matchRoom =

        String(patient.phong_id)

        ===

        String(selectedRoomId);

      if (!matchRoom) return false;

      if (statusFilter === 'waiting') {

        return (
          patient.trang_thai === 'cho_kham'
        );
      }

      if (statusFilter === 'done') {

        return (
          patient.trang_thai === 'hoan_thanh'
        );
      }

      return true;
    });

  /**
   * =========================
   * START EXAM
   * =========================
   */
  
  const handleFlowUp= 
  async (patient)=>{


  }
  const handleStartExamining =
    async (patient) => {

    try {

      /**
       * RESET FORM
       */

      setSymptoms("");

      setConclusion("");

      setTeethData({});

      setPrescription([]);

      /**
       * LOAD DỮ LIỆU CŨ
       */

      if (

        patient.trang_thai === 'hoan_thanh'

        ||

        patient.trang_thai === 'cho_phau_thuat'

      ) {

        const detail = await getAll(
          `kham-benh/chi-tiet/${patient.id}`
        );

        console.log(
          'DETAIL:',
          detail
        );

        setSymptoms(
          detail?.trieu_chung || ""
        );

        setConclusion(
          detail?.ket_luan || ""
        );

        setTeethData(
          detail?.teeth_data || {}
        );

        setPrescription(
          detail?.don_thuoc || []
        );
        setChiDinhPhongId(
          detail?.phong_chi_dinh_id || ""
        );
      }

      /**
       * OPEN FORM
       */

      setSelectedPatient(patient);

      setIsExamining(true);

    } catch (error) {

      console.error(
        'START ERROR:',
        error
      );

      alert(
        "Không thể tải dữ liệu khám"
      );
    }
  };

  /**
   * =========================
   * TOOTH
   * =========================
   */

  const toggleToothDetail = (
    toothId,
    value,
    type
  ) => {

    setTeethData(previousData => {

      const tooth =

        previousData[toothId]

        ||

        {
          diseases: [],
          methods: []
        };

      const list = tooth[type];

      const newList =

        list.includes(value)

          ? list.filter(
              item => item !== value
            )

          : [...list, value];

      return {

        ...previousData,

        [toothId]: {

          ...tooth,

          [type]: newList
        }
      };
    });
  };

  /**
   * =========================
   * UPDATE PRESCRIPTION
   * =========================
   */

  const updatePrescription = (
    index,
    field,
    value
  ) => {

    const updatedPrescription = [...prescription];

    updatedPrescription[index][field] = value;

    setPrescription(updatedPrescription);
  };

  /**
   * =========================
   * SAVE EXAM
   * =========================
   */

  const handleSaveExamination =
    async (status) => {

    if (!selectedPatient) return;

    if (
    selectedPatient?.trang_thai === "hoan_thanh" ||
    selectedPatient?.trang_thai === "da_thanh_toan"
  ) {

    message.warning(
      "Phiếu khám đã hoàn thành, chỉ được xem"
    );

    return;
  }
    try {
     const selectedPhongChiDinh =
  phongChiDinhList.find(
    room =>
      room.id == chiDinhPhongId
  );
console.log(
  "selectedPhongChiDinh",
  selectedPhongChiDinh
);

      const payload = {

        tiep_don_id:
          selectedPatient.id,

        benh_nhan_id:
          selectedPatient.benh_nhan_id,

        trieu_chung:
          symptoms,

        ket_luan:
          conclusion,

        trang_thai_moi:
          status,

        teeth_data:
          teethData,
       phong_chi_dinh_id:
    chiDinhPhongId,

  bac_si_chi_dinh:
    phongChiDinhList.find(
      room => room.id == chiDinhPhongId
    )?.bac_si_id,
        don_thuoc:

          prescription.map(item => ({

            id: item.id,

            quantity:
              item.quantity
              ||
              item.dosage
              ||
              1,

            instruction:
              item.instruction || ""
          }))
      };

      await update(

        'kham-benh/hoan-thanh',

        selectedPatient.id,

        payload
      );
message.success(
  'Lưu khám thành công!'
);

if (

  status === 'hoan_thanh'

) {

    setTimeout(() => {

    printMedicalExam();

    setIsExamining(false);

    setSelectedPatient(null);

  }, 300);

}

loadData();

    } catch (error) {

      console.error(
        'SAVE ERROR:',
        error
      );
    }
  };
  
   
// =========================
// NHẮC LỊCH KHÁM
// =========================

useEffect(() => {

  const interval = setInterval(
    async () => {

      try {

        const now =
          new Date();

        const currentMinutes =

          now.getHours() * 60

          +

          now.getMinutes();

        filteredPatients.forEach(
          (patient) => {

            // =====================
            // KHÔNG CÓ GIỜ HẸN
            // =====================

            if (
              !patient.gio_hen
            ) return;

            const [h, m] =

              patient.gio_hen
                .split(":");

            const lichMinutes =

              parseInt(h) * 60

              +

              parseInt(m);

            const diff =

              lichMinutes
              -
              currentMinutes;

            // =====================
            // TRƯỚC 3 PHÚT
            // =====================

            if (

              diff <= 3

              &&

              diff >= 0

            ) {

              // =====================
              // TRÁNH SPAM
              // =====================

              const key =

                `lich_${patient.id}`;

              if (

                !sessionStorage.getItem(
                  key
                )

              ) {

                notification.info({

                  message:
                    "Lịch khám sắp tới",

                  description:

                    `${patient.gio_hen}
                    - ${patient
                      ?.benh_nhan
                      ?.ho_ten}
                    sắp tới khám`,

                  placement:
                    "topRight",
                });
                setReminderPatient(patient);

                setShowReminderModal(true);
                sessionStorage.setItem(
                  key,
                  "1"
                );
              }
            }
          }
        );

      } catch (err) {

        console.log(err);
      }

    },

    60000
  );

  return () =>
    clearInterval(interval);

}, [filteredPatients]);




  /**
   * =========================
   * MÀN HÌNH DANH SÁCH
   * =========================
   */

  if (!isExamining) {

    return (

      <div className="min-h-screen bg-slate-100 p-4">

        {/* HEADER */}

        <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">

          <div className="flex items-center justify-between">

            <div>

              <h1 className="text-2xl font-bold text-slate-800">

                Tiếp nhận khám bệnh

              </h1>

              <p className="text-sm text-slate-400 mt-1">

                Quản lý bệnh nhân nha khoa

              </p>

            </div>

            <div className="flex gap-2">

              <select

                value={selectedRoomId}

              onChange={(e) => {

                    console.log(
                      "SELECT VALUE",
                      e.target.value
                    );

                    setChiDinhPhongId(
                      Number(e.target.value)
                    );
                  }}

                className="
                  h-10 px-4 rounded-xl
                  border border-slate-200
                  bg-white text-sm
                "
              >

                {
                  phongKhamList.map(room => (

                    <option
                      key={room.id}
                      value={room.id}
                    >
                      {room.ten_phong}
                    </option>
                  ))
                }

              </select>

              <button

                onClick={loadData}

                className="
                  h-10 px-4 rounded-xl
                  bg-slate-200 hover:bg-slate-300
                  text-sm font-semibold
                "
              >

                Làm mới

              </button>

            </div>

          </div>

        </div>

        {/* FILTER */}

        <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">

          <div className="flex gap-2">

            <button

              onClick={() =>
                setStatusFilter('all')
              }

              className={`
                px-4 py-2 rounded-xl text-sm font-semibold

                ${
                  statusFilter === 'all'

                    ? 'bg-blue-600 text-white'

                    : 'bg-slate-100'
                }
              `}
            >

              Tất cả

            </button>

            <button

              onClick={() =>
                setStatusFilter('waiting')
              }

              className={`
                px-4 py-2 rounded-xl text-sm font-semibold

                ${
                  statusFilter === 'waiting'

                    ? 'bg-yellow-500 text-white'

                    : 'bg-yellow-100 text-yellow-700'
                }
              `}
            >

              Chưa khám

            </button>

            <button

              onClick={() =>
                setStatusFilter('done')
              }

              className={`
                px-4 py-2 rounded-xl text-sm font-semibold

                ${
                  statusFilter === 'done'

                    ? 'bg-green-600 text-white'

                    : 'bg-green-100 text-green-700'
                }
              `}
            >

              Hoàn thành

            </button>

          </div>

        </div>
        {
  showReminderModal && (

    <div
      className="
        fixed inset-0
        bg-black/40
        flex items-center
        justify-center
        z-[999]
      "
    >

      <div
        className="
          bg-white
          rounded-2xl
          p-6
          w-[380px]
          shadow-xl
        "
      >

        <h2
          className="
            text-xl font-bold
            mb-2
          "
        >
          Bệnh nhân tới giờ khám
        </h2>

        <p
          className="
            text-slate-500
            mb-4
          "
        >

          {
            reminderPatient
              ?.benh_nhan
              ?.ho_ten
          }

        </p>

        <div
          className="
            flex gap-2
          "
        >

          <button

            onClick={() =>
              setShowReminderModal(false)
            }

            className="
              flex-1 h-10
              rounded-xl
              bg-slate-200
            "
          >

            Đóng

          </button>

          <button

            onClick={() => {

              handleStartExamining(
                reminderPatient
              );

              setShowReminderModal(false);

            }}

            className="
              flex-1 h-10
              rounded-xl
              bg-blue-600
              text-white
              font-semibold
            "
          >

            Tiếp nhận

          </button>

        </div>

      </div>

    </div>
  )
}
        {/* TABLE */}

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

          <table className="w-full">

            <thead className="bg-slate-50">

              <tr>

                <th className="text-left p-4 text-sm font-bold text-slate-700">
                  Bệnh nhân
                </th>

                <th className="text-left p-4 text-sm font-bold text-slate-700">
                  Giờ khám
                </th>

                <th className="text-left p-4 text-sm font-bold text-slate-700">
                  Dịch vụ
                </th>

                <th className="text-left p-4 text-sm font-bold text-slate-700">
                  Trạng thái
                </th>

                <th className="text-center p-4 text-sm font-bold text-slate-700">
                  Thao tác
                </th>

              </tr>

            </thead>

            <tbody>

              {
                filteredPatients.map(patient => (

                  <tr
                    key={patient.id}
                    className={`

                      border-t
                      hover:bg-slate-50

                      ${
                        patient.uu_tien
                        ? 'bg-red-50'
                        : ''
                      }

                    `}
                  >

                    {/* =========================
                        BỆNH NHÂN
                    ========================= */}

                    <td className="p-4">

                      <div className="flex flex-col gap-1">

                        <p className="font-semibold text-slate-800">

                          {
                            patient.benh_nhan?.ho_ten
                          }

                        </p>

                        {
                          patient.thong_bao
                          &&
                          (
                            <span

                              className={`

                                inline-flex items-center
                                w-fit
                                px-3 py-1 rounded-full
                                text-xs font-bold

                                ${
                                  patient.uu_tien

                                  ? 'bg-red-100 text-red-600'

                                  : 'bg-blue-100 text-blue-600'
                                }

                              `}
                            >

                              {
                                patient.thong_bao
                              }

                            </span>
                          )
                        }

                      </div>

                    </td>

                    {/* =========================
                        GIỜ KHÁM
                    ========================= */}

                    <td className="p-4">

                      {
                        patient.gio_hen

                        ? (

                          <div>

                            <p
                              className={`

                                font-bold text-sm

                                ${
                                  patient.uu_tien

                                  ? 'text-red-600'

                                  : 'text-blue-600'
                                }

                              `}
                            >

                              {
                                patient.gio_hen
                              }

                            </p>

                            <small className="text-slate-400">

                              {
                                patient.ngay_hen
                              }

                            </small>

                          </div>
                        )

                        : (

                          <span className="text-slate-400 text-sm">

                            Khách thường

                          </span>
                        )
                      }

                    </td>

                    {/* =========================
                        DỊCH VỤ
                    ========================= */}

                    <td className="p-4 text-sm text-slate-600">

                      {
                        patient.dich_vu?.ten_dich_vu
                      }

                    </td>

                    {/* =========================
                        TRẠNG THÁI
                    ========================= */}

                    <td className="p-4">

                      {
                        patient.trang_thai === 'hoan_thanh'

                        ? (

                          <span
                            className="
                              px-3 py-1 rounded-full
                              bg-green-100
                              text-green-700
                              text-xs font-semibold
                            "
                          >

                            Hoàn thành

                          </span>
                        )

                        : patient.trang_thai
                          === 'cho_phau_thuat'

                        ? (

                          <span
                            className="
                              px-3 py-1 rounded-full
                              bg-purple-100
                              text-purple-700
                              text-xs font-semibold
                            "
                          >

                            Chờ phẫu thuật

                          </span>
                        )

                        : (

                          <span
                            className="
                              px-3 py-1 rounded-full
                              bg-yellow-100
                              text-yellow-700
                              text-xs font-semibold
                            "
                          >

                            Chờ khám

                          </span>
                        )
                      }

                    </td>

                    {/* =========================
                        THAO TÁC
                    ========================= */}

                    <td className="p-4 text-center">

                      <button

                        onClick={() =>
                          handleStartExamining(patient)
                        }

                        className={`

                          px-4 py-2 rounded-xl
                          text-white text-sm font-semibold

                          ${
                            patient.uu_tien

                            ? 'bg-red-600 hover:bg-red-700'

                            : 'bg-blue-600 hover:bg-blue-700'
                          }

                        `}
                      >

                        {
                          patient.uu_tien

                          ? 'Ưu tiên khám'

                          : 'Tiếp nhận'
                        }

                      </button>

                    </td>

                  </tr>
                ))
              }

            </tbody>

          </table>

        </div>

      </div>

    );

  }

  /**
   * =========================
   * MÀN HÌNH KHÁM BỆNH (FORM)
   * =========================
   */

  return (

    <div className="min-h-screen bg-slate-100 p-4">

      {/* HEADER FORM */}

      <div
        className="
          bg-white rounded-2xl
          shadow-sm p-4 mb-4
          flex items-center justify-between
        "
      >

        <div>

          <h1
            className="
              text-2xl font-bold
              text-slate-800
            "
          >

            Khám bệnh nha khoa

          </h1>

          <p
            className="
              text-sm text-slate-400 mt-1
            "
          >

            {
              selectedPatient?.benh_nhan
                ?.ho_ten
            }

          </p>

        </div>

        <div className="flex gap-2">

          <button

            onClick={() => {

              setIsExamining(false);

              setSelectedPatient(null);

            }}

            className="
              px-4 py-2 rounded-xl
              bg-slate-200 hover:bg-slate-300
              text-sm font-semibold
            "
          >

            Quay lại

          </button>
                <button

  onClick={async () => {

    setIndication(
      'Chỉ định phẫu thuật'
    );

    await handleSaveExamination(
      'cho_phau_thuat'
    );

    setTimeout(() => {

      printIndication();

    }, 300);

  }}

  className="
    px-4 py-2 rounded-xl
    bg-yellow-500 hover:bg-yellow-600
    text-white text-sm font-semibold
  "
>

  Chỉ định

</button>
          <button
            disabled={isLocked}
            onClick={() =>

              handleSaveExamination(
                'hoan_thanh'
              )
            }

            className="
              px-4 py-2 rounded-xl
              bg-green-600 hover:bg-green-700
              text-white text-sm font-semibold
            "
          >

            Hoàn thành

          </button>
                  <button

        onClick={() =>
          setOpenTaiKham(true)
        }

        className="
          px-4 py-2 rounded-xl
          bg-orange-500 hover:bg-orange-600
          text-white text-sm font-semibold
        "
      >

        Hẹn tái khám

      </button>
        </div>

      </div>
<div
  className="
    bg-white rounded-xl
    shadow-sm border
    border-slate-100
    p-4 mb-4
  "
>

  <div className="flex items-center gap-3">

    <span
      className="
        text-sm font-semibold
        text-slate-700
        whitespace-nowrap
      "
    >
      Phòng chỉ định
    </span>

    <select

      value={chiDinhPhongId}

      onChange={(e) =>
        setChiDinhPhongId(
          e.target.value
        )
      }

      className="
        flex-1 h-10
        rounded-lg
        border border-slate-200
        px-3 text-sm
        outline-none
        focus:ring-2
        focus:ring-yellow-500
      "
    >

      <option value="">
        Chọn phòng
      </option>

      {
        phongChiDinhList.map(room => (

          <option
            key={room.id}
            value={room.id}
          >
            {room.ten_phong}
          </option>

        ))
      }

    </select>

  </div>

</div>
      {/* BODY FORM */}

      <div
        className="
          flex gap-4
          items-start
        "
      >

        {/* LEFT COLUMN */}

        <div
          className="
            flex-1
            min-w-0
            space-y-4
          "
        >

          {/* TRIỆU CHỨNG */}

          <div
            className="
              bg-white rounded-2xl
              shadow-sm border border-slate-100
              p-5
            "
          >

            <h2
              className="
                text-lg font-bold
                text-slate-800 mb-4
              "
            >

              Triệu chứng

            </h2>

            <textarea
              disabled={isLocked}
              value={symptoms}

              onChange={(e) =>
                setSymptoms(
                  e.target.value
                )
              }

              rows={4}

              className="
                w-full rounded-2xl
                border border-slate-200
                p-4 text-sm
                outline-none
                focus:ring-2
                focus:ring-blue-500
              "

              placeholder="
                Nhập triệu chứng...
              "
            />

          </div>

          {/* SƠ ĐỒ RĂNG (TOOTH CHART) */}

          <ToothChart

            teethData={teethData}

            activeTooth={activeTooth}

            setActiveTooth={setActiveTooth}

            toggleToothDetail={
              toggleToothDetail
            }

            diseaseList={diseaseList}

            methodList={methodList}
          />

          {/* BẢNG CHẨN ĐOÁN (DIAGNOSIS TABLE) */}

          <DiagnosisTable
            teethData={teethData}
          />

          {/* KẾT LUẬN KHÁM */}

          <div
            className="
              bg-white rounded-2xl
              shadow-sm border border-slate-100
              p-5
            "
          >

            <h2
              className="
                text-lg font-bold
                text-slate-800 mb-4
              "
            >

              Kết luận

            </h2>

            <textarea
              disabled={isLocked}
              value={conclusion}

              onChange={(e) =>
                setConclusion(
                  e.target.value
                )
              }

              rows={4}

              className="
                w-full rounded-2xl
                border border-slate-200
                p-4 text-sm
                outline-none
                focus:ring-2
                focus:ring-blue-500
              "

              placeholder="
                Nhập kết luận...
              "
            />

          </div>


        </div>

        {/* RIGHT COLUMN (ĐƠN THUỐC) */}
        <div
          className="
            w-[420px]
            shrink-0
          "
        >

          <PrescriptionList

            prescription={prescription}

            setPrescription={
              setPrescription
            }

            updatePrescription={
              updatePrescription
            }

            onOpenModal={() =>
              setShowStockModal(true)
            }

            printMedicalExam={
              printMedicalExam
            }

          />

        </div>

      </div>

      {/* MEDICINE MODAL */}

      <MedicineModal

        show={showStockModal}

        onClose={() =>
          setShowStockModal(false)
        }

        onAdd={(medicine) =>

          setPrescription([

            ...prescription,

            {

              ...medicine,

              quantity:
                medicine.dosage || 1,

              dosage:
                medicine.dosage || 1,

              instruction:
                medicine.instruction || ""
            }
          ])
        }
        
        medicineStock={medicineStock}
      />

{/* =====================================
    MODAL TÁI KHÁM
===================================== */}

{
}
{openTaiKham && (

  <div
    className="
      fixed inset-0
      bg-slate-900/40
      backdrop-blur-sm
      flex items-center
      justify-center
      z-[100]
      p-4
    "
  >

```
<div
  className="
    bg-white rounded-2xl
    p-6 w-full
    max-w-[380px]
    shadow-xl
    border border-slate-100
  "
>

  {/* HEADER */}

  <div className="mb-6">

    <h2
      className="
        text-xl font-bold
        text-slate-800
      "
    >

      Hẹn tái khám

    </h2>

    <p
      className="
        text-slate-400 text-sm
      "
    >

      {
        selectedPatient?.benh_nhan
          ?.ho_ten
      }

    </p>

  </div>

  {/* FORM */}

  <div className="space-y-4">

    {/* DỊCH VỤ */}

    <div>

      <label
        className="
          text-xs font-bold
          text-slate-500
          mb-1 block
        "
      >

        Dịch vụ tái khám

      </label>

      <select

        value={selectedTaiKhamService}

        onChange={(e) =>
          setSelectedTaiKhamService(
            e.target.value
          )
        }

        className="
          w-full h-10
          border border-slate-200
          rounded-lg px-3
          text-sm
        "
      >

        <option value="">
          Chọn dịch vụ
        </option>

        {
          methodList.map(
            (item, index) => (

            <option
              key={index}
              value={index + 1}
            >

              {item}

            </option>
          ))
        }

      </select>

    </div>

    {/* NGÀY */}

    <div>

      <label
        className="
          text-xs font-bold
          text-slate-500
          mb-1 block
        "
      >

        Chọn ngày

      </label>

      <input

        type="date"

        value={ngayTaiKham}

        onChange={(e) =>
          setNgayTaiKham(
            e.target.value
          )
        }

        className="
          w-full h-10
          border border-slate-200
          rounded-lg px-3
        "
      />

    </div>

    {/* GIỜ */}

    <div>

      <label
        className="
          text-xs font-bold
          text-slate-500
          mb-1 block
        "
      >

        Chọn giờ

      </label>

      <input

        type="time"

        value={gioTaiKham}

        onChange={(e) =>
          setGioTaiKham(
            e.target.value
          )
        }

        className="
          w-full h-10
          border border-slate-200
          rounded-lg px-3
        "
      />

    </div>

  </div>

  {/* FOOTER */}

  <div className="flex gap-2 mt-8">

    <button

      onClick={() =>
        setOpenTaiKham(false)
      }

      className="
        flex-1 h-10
        rounded-lg
        bg-slate-100
      "
    >

      Hủy

    </button>

    <button

      onClick={async () => {

        try {

          if (
            !ngayTaiKham
            ||
            !gioTaiKham
          ) {

            message.warning(
              "Vui lòng chọn đầy đủ thời gian"
            );

            return;
          }
            await create(

            'dat-lich/tai-kham',

            {

            tai_khoan_id: null,

            benh_nhan_id:

              selectedPatient
                ?.benh_nhan
                ?.id,

            bac_si_id:
              selectedPatient
                ?.bac_si_id,

            dich_vu_id:

              selectedTaiKhamService

              ||

              selectedPatient
                ?.dich_vu_id,

            phong_id:
              selectedPatient
                ?.phong_id,

            kham_benh_id:null,

            ngay_hen:
              ngayTaiKham,

            gio_hen:
              gioTaiKham,

            loai_dat_lich:
              "tai_kham",


            }
          );
          message.success(
            'Đã tạo lịch tái khám'
          );

          setOpenTaiKham(false);

          setNgayTaiKham("");

          setGioTaiKham("");

          setSelectedTaiKhamService("");

          loadData();

        } catch (err) {

          console.log(err);

          message.error(
            'Không thể tạo lịch'
          );
        }

      }}

      className="
        flex-1 h-10
        rounded-lg
        bg-blue-600
        text-white
      "
    >

      Xác nhận

    </button>

  </div>

</div>


  </div>

)}

      {/* PRINT ĐƠN THUỐC */}

      <div className="hidden">

        <PrintMedicalExam

          ref={printRef}

          prescription={prescription}

          patient={selectedPatient}

          symptoms={symptoms}

          conclusion={conclusion}

        />

      </div>

          {/* PRINT CHỈ ĐỊNH */}

          <div className="hidden">

            <PrintIndication

      ref={indicationPrintRef}

      patient={selectedPatient}

      symptoms={symptoms}

      conclusion={conclusion}

      teethData={teethData}

      phong={
        phongChiDinhList.find(
          room =>
            room.id == chiDinhPhongId
        )
      }

    />
    

      </div>
    </div>
  );
};

export default DoctorDashboard;