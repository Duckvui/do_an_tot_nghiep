import React, {
  useState,
  useEffect
} from "react";

import dayjs from "dayjs";

import {
  Modal,
  Row,
  Col,
  Select,
  Button,
  DatePicker,
  Switch,
  Avatar,
  Space,
  message,
} from "antd";

import {
  SearchOutlined,
  SaveOutlined,
  DeleteOutlined,
  CopyOutlined,
  CalendarOutlined,
  FileExcelOutlined,
} from "@ant-design/icons";

import {
  getAll,
  create
} from "../../services/api";

const { RangePicker } =
  DatePicker;

const caOptions = [
  {
    value: 1,
    label: "Ca sáng",
  },

  {
    value: 2,
    label: "Ca chiều",
  },

  {
    value: 3,
    label: "Cả ngày",
  },

  {
    value: 4,
    label: "Nghỉ",
  },
];

export default function AssignModal({
  open,
  onClose,
}) {

  // =========================
  // STATE
  // =========================

  const [showAssignedOnly,
    setShowAssignedOnly] =
    useState(false);

  const [loading,
    setLoading] =
    useState(false);

  const [nhanVienData,
    setNhanVienData] =
    useState([]);

  const [scheduleData,
    setScheduleData] =
    useState({});

  const [dateRange,
    setDateRange] =
    useState([
      dayjs(),
      dayjs().add(6, "day"),
    ]);

  // =========================
  // GENERATE DAYS
  // =========================

  const generateDays = () => {

    if (
      !dateRange ||
      dateRange.length !== 2
    ) return [];

    const start =
      dateRange[0];

    const end =
      dateRange[1];

    const result = [];

    let current = start;

    while (
      current.isBefore(end) ||
      current.isSame(end, "day")
    ) {

      result.push({

        value:
          current.format(
            "YYYY-MM-DD"
          ),

        label:
          current.format(
            "dd\nDD/MM"
          ),
      });

      current =
        current.add(1, "day");
    }

    return result;
  };

  const days =
    generateDays();

  // =========================
  // FETCH NHÂN VIÊN
  // =========================

useEffect(() => {
  if (open) {
    fetchNhanVien();
    fetchSchedule();
  }
}, [open]);

  const fetchNhanVien =
  async () => {

    try {

      const res =
        await getAll(
          "/taikhoan"
        );

      console.log(
        "TAI KHOAN:",
        res
      );

      const list = Array.isArray(res)
      ? res
      : res.data || [];

    setNhanVienData(
      list.filter(item => item.vai_tro_id !== 6)
    );

    } catch (error) {

      console.log(error);
    }
  };
const fetchSchedule = async () => {
  try {
    const res = await getAll("/lich-lam-viec");

    const list = Array.isArray(res)
      ? res
      : res.data || [];

    const data = {};

    list.forEach((item) => {
      data[
        `${item.tai_khoan_id}_${dayjs(item.ngay_lam).format("YYYY-MM-DD")}`
      ] = item.ca_lam_viec_id;
    });

    setScheduleData(data);

    console.log("SCHEDULE:", data);
  } catch (error) {
    console.log(error);
  }
};
  // =========================
  // SELECT CELL
  // =========================

  const renderCell = (
    nhanVienId,
    ngayLam
  ) => (

    <Select
      style={{
        width: "100%",
      }}

      value={
        scheduleData[
          `${nhanVienId}_${ngayLam}`
        ]
      }

      onChange={(value) => {

        setScheduleData(
          (prev) => ({

            ...prev,

            [`${nhanVienId}_${ngayLam}`]:
              value,
          })
        );
      }}

      options={caOptions}

      placeholder="Ca"

      allowClear
    />
  );

  // =========================
  // SAVE
  // =========================

  const handleSave =
  async () => {

    try {

      setLoading(true);

      const payload = [];

      Object.keys(scheduleData)
        .forEach((key) => {

          const [
            taiKhoanId,
            ngayLam
          ] = key.split("_");

          payload.push({

            tai_khoan_id:
              taiKhoanId,

            ngay_lam:
              ngayLam,

            ca_lam_viec_id:
              scheduleData[key],

            phong_id: 1,
          });
        });

      console.log(
        "PAYLOAD:",
        payload
      );

      for (const item of payload) {

        await create(
          "/lich-lam-viec/update-cell",
          item
        );
      }

      message.success(
        "Lưu phân công thành công"
      );

      onClose();

    } catch (error) {

      console.log(error);

      alert(
        "Có lỗi xảy ra"
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <Modal
      open={open}

      onCancel={onClose}

      footer={null}

      width={1600}

      centered

      style={{
        top: 20,
      }}

      closable={false}
    >

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-start mb-4">

        <div>

          <div
            style={{
              fontSize: 38,
              fontWeight: 700,
            }}
          >

            Phân công lịch làm việc

          </div>

          <div
            style={{
              color: "#64748b",
              marginTop: 8,
            }}
          >

            Phân công theo tuần
            cho nhân viên

          </div>
        </div>

        <div className="d-flex gap-2">

          <Button
            size="large"
            icon={
              <CalendarOutlined />
            }
          >

            Xem dạng tuần

          </Button>


          <Button
            danger
            size="large"
            icon={
              <DeleteOutlined />
            }
          >

            Trống lịch

          </Button>

          <Button
            type="primary"

            size="large"

            loading={loading}

            onClick={
              handleSave
            }

            icon={
              <SaveOutlined />
            }
          >

            Lưu phân công

          </Button>
        </div>
      </div>

      {/* FILTER */}
      <div
        style={{
          background: "#fff",

          border:
            "1px solid #f1f5f9",

          borderRadius: 20,

          padding: 24,

          marginBottom: 24,
        }}
      >

        <Row gutter={[20, 20]}>

          {/* RANGE */}
          <Col span={6}>

            <label className="fw-semibold mb-2 d-block">

              Khoảng thời gian

            </label>

            <RangePicker
              size="large"

              className="w-100"

              value={dateRange}

              onChange={(dates) => {

                if (dates) {

                  setDateRange(
                    dates
                  );
                }
              }}
            />
          </Col>

          {/* CA */}
          <Col span={4}>

            <label className="fw-semibold mb-2 d-block">

              Ca làm

            </label>

            <Select
              size="large"

              className="w-100"

              placeholder="Tất cả ca"

              options={caOptions}
            />
          </Col>

          {/* PHÒNG */}
          <Col span={4}>

            <label className="fw-semibold mb-2 d-block">

              Phòng

            </label>

            <Select
              size="large"

              className="w-100"

              placeholder="Tất cả phòng"

              options={[
                {
                  value: 1,
                  label:
                    "Phòng khám 1",
                },

                {
                  value: 2,
                  label:
                    "Phòng khám 2",
                },
              ]}
            />
          </Col>

          {/* SWITCH */}
          <Col
            span={6}
            className="d-flex align-items-end"
          >

            <div className="d-flex align-items-center gap-3">

              <Switch
                checked={
                  showAssignedOnly
                }

                onChange={
                  setShowAssignedOnly
                }
              />

              <span>

                Chỉ hiển thị
                nhân viên đã phân công

              </span>
            </div>
          </Col>

          {/* BUTTON */}
          <Col
            span={4}
            className="d-flex align-items-end justify-content-end"
          >

            <Button
              type="primary"

              size="large"

              icon={
                <SearchOutlined />
              }
            >

              Lọc

            </Button>
          </Col>
        </Row>
      </div>

      {/* TOOLBAR */}
      <div
        style={{
          background: "#fff",

          border:
            "1px solid #f1f5f9",

          borderRadius: 20,

          padding: 20,

          marginBottom: 20,
        }}
      >

        <div className="d-flex align-items-center gap-3 flex-wrap">

          <div
            style={{
              fontWeight: 700,
            }}
          >

            CA LÀM VIỆC

          </div>

          <Button>
            Ca sáng
          </Button>

          <Button>
            Ca chiều
          </Button>

          <Button>
            Ca tối
          </Button>

          <Button>
            Cả ngày
          </Button>

          <Button danger>
            Nghỉ
          </Button>

        </div>
      </div>

      {/* TABLE */}
      <div
        style={{
          border:
            "1px solid #f1f5f9",

          borderRadius: 20,

          overflow: "auto",
        }}
      >

        <table className="table align-middle mb-0">

          <thead
            style={{
              background: "#f8fafc",
            }}
          >

            <tr>

              <th
                style={{
                  width: 280,
                  padding: 20,
                }}
              >

                Nhân viên

              </th>

              {days.map(
                (day) => (

                  <th
                    key={day.value}

                    style={{
                      textAlign:
                        "center",

                      minWidth: 180,
                    }}
                  >

                    {day.label
                      .split("\n")
                      .map(
                        (
                          line,
                          index
                        ) => (

                          <div
                            key={index}
                          >

                            {line}

                          </div>
                        )
                      )}

                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>

            {Array.isArray(
              nhanVienData
            ) &&

              nhanVienData.map(
                (item) => (

                  <tr key={item.id}>

                    {/* NHÂN VIÊN */}
                    <td
                      style={{
                        padding: 20,
                      }}
                    >

                      <div className="d-flex align-items-center gap-3">

                        <Avatar
                          size={52}

                          src={`https://i.pravatar.cc/150?u=${item.id}`}
                        />

                        <div>

                          <div
                            style={{
                              fontWeight: 600,
                            }}
                          >

                            {
                              item.username
                            }

                          </div>

                          <div
                            style={{
                              color:
                                "#64748b",
                            }}
                          >

                            {
                              item.vai_tro
                            }

                          </div>
                        </div>
                      </div>
                    </td>

                    {/* DAYS */}
                    {days.map(
                      (
                        day,
                        idx
                      ) => (

                        <td
                          key={idx}
                        >

                          {renderCell(
                            item.id,
                            day.value
                          )}

                        </td>
                      )
                    )}
                  </tr>
                )
              )}
          </tbody>
        </table>
      </div>

      {/* FOOTER */}
      <div className="d-flex justify-content-between mt-4">

        <div
          style={{
            color: "#64748b",
          }}
        >

          Chọn ca làm trong từng ô
          để phân công nhanh

        </div>

        <Space>

          <Button
            size="large"
            onClick={onClose}
          >

            Đóng

          </Button>

          <Button
            type="primary"

            size="large"

            loading={loading}

            onClick={
              handleSave
            }

            icon={
              <SaveOutlined />
            }
          >

            Lưu toàn bộ

          </Button>
        </Space>
      </div>
    </Modal>
  );
}