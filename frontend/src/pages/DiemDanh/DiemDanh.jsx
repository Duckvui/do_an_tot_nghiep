import React, {
  useEffect,
  useState,
} from "react";

import {
  Card,
  Button,
  Row,
  Col,
  Statistic,
  Table,
  message,
  Tag,
  Select,
  Input,
  Modal,
  Form,
  DatePicker,
} from "antd";

import {
  LoginOutlined,
  LogoutOutlined,
  ArrowLeftOutlined,
  SearchOutlined,
  FileTextOutlined,
} from "@ant-design/icons";

import dayjs from "dayjs";

import {
  useNavigate,
} from "react-router-dom";

import {
  getAll,
  create,
} from "../../services/api";

export default function ChamCong() {

  const navigate =
    useNavigate();

  const [loading,
    setLoading] =
    useState(false);

  const [data,
    setData] =
    useState([]);

  const [filteredData,
    setFilteredData] =
    useState([]);

  const [homNay,
    setHomNay] =
    useState(null);

  const [thang,
    setThang] =
    useState(
      new Date().getMonth() + 1
    );

  const [nam,
    setNam] =
    useState(
      new Date().getFullYear()
    );

  const [search,
    setSearch] =
    useState("");

  const [openModal,
    setOpenModal] =
    useState(false);

  const [form] =
    Form.useForm();

  // =========================
  // FETCH
  // =========================

  useEffect(() => {

    fetchData();

  }, [thang, nam]);

  const fetchData =
  async () => {

    try {

      setLoading(true);

      const res =
        await getAll(

          `/diem-danh/thang?thang=${thang}&nam=${nam}`
        );

      const finalData =

        Array.isArray(res)

          ? res

          : res.data || [];

      setData(finalData);

      setFilteredData(
        finalData
      );

      const today =
        new Date()
        .toISOString()
        .split("T")[0];

      const current =
        finalData.find(
          (i) =>
            i.ngay === today
        );

      setHomNay(current);

    } catch (error) {

      console.log(error);

      message.error(
        "Không tải được dữ liệu"
      );

    } finally {

      setLoading(false);
    }
  };

  // =========================
  // SEARCH
  // =========================

  const handleSearch = (
    value
  ) => {

    setSearch(value);

    const filtered =
      data.filter((item) =>

        item.ngay
        ?.toLowerCase()
        .includes(
          value.toLowerCase()
        )
      );

    setFilteredData(
      filtered
    );
  };

  // =========================
  // CHECK IN
  // =========================

  const handleCheckIn =
  async () => {

    try {

      await create(
        "/diem-danh/check-in"
      );

      message.success(
        "Check in thành công"
      );

      fetchData();

    } catch (error) {

      console.log(error);

      message.error(
        "Check in thất bại"
      );
    }
  };

  // =========================
  // CHECK OUT
  // =========================

  const handleCheckOut =
  async () => {

    try {

      await create(
        "/diem-danh/check-out"
      );

      message.success(
        "Check out thành công"
      );

      fetchData();

    } catch (error) {

      console.log(error);

      message.error(
        "Check out thất bại"
      );
    }
  };

  // =========================
  // XIN NGHỈ
  // =========================

  const handleXinNghi =
  async (values) => {

    try {

      await create(

        "/don-xin-nghi",

        {
          tu_ngay:
            values.tu_ngay
            .format("YYYY-MM-DD"),

          den_ngay:
            values.den_ngay
            .format("YYYY-MM-DD"),

          ly_do:
            values.ly_do,
        }
      );

      message.success(
        "Gửi đơn thành công"
      );

      setOpenModal(false);

      form.resetFields();

    } catch (error) {

      console.log(error);

      message.error(
        "Gửi đơn thất bại"
      );
    }
  };

  // =========================
  // TABLE
  // =========================

  const columns = [

    {
      title: "Ngày",
      dataIndex: "ngay",
    },

    {
      title: "Giờ vào",
      dataIndex: "gio_vao",

      render: (v) =>
        v || "--",
    },

    {
      title: "Giờ ra",
      dataIndex: "gio_ra",

      render: (v) =>
        v || "--",
    },

    {
      title: "Số giờ",
      dataIndex: "so_gio",

      render: (v) =>
        `${v || 0} giờ`,
    },

    {
      title: "Trạng thái",
      dataIndex: "trang_thai",

      render: (v) => {

        let color =
          "green";

        if (
          v === "Co_phep"
        ) {
          color = "orange";
        }

        return (

          <Tag color={color}>

            {v}

          </Tag>
        );
      },
    },
  ];

  return (

    <div
      style={{
        padding: 24,
        background: "#f5f7fb",
        minHeight: "100vh",
      }}
    >

      {/* HEADER */}

      <div className="d-flex justify-content-between align-items-start mb-4">

        <div>

          <Button
            type="text"

            icon={
              <ArrowLeftOutlined />
            }

            onClick={() =>
              navigate(-1)
            }

            style={{
              fontSize: 16,
              fontWeight: 500,
              color: "#334155",
              paddingLeft: 0,
              marginBottom: 10,
            }}
          >

            Quay lại

          </Button>

          <h2
            className="
              fw-bold
              mb-1
            "
          >

            Chấm công cá nhân

          </h2>

          <div
            className="
              text-secondary
            "
          >

            Theo dõi thời gian làm việc

          </div>

        </div>

        {/* BUTTON */}

        <div className="d-flex gap-2">

          <Button
            type="primary"

            size="large"

            disabled={
              homNay?.gio_vao
            }

            icon={
              <LoginOutlined />
            }

            onClick={
              handleCheckIn
            }
          >

            Check In

          </Button>

          <Button
            danger

            size="large"

            disabled={
              !homNay?.gio_vao ||
              homNay?.gio_ra
            }

            icon={
              <LogoutOutlined />
            }

            onClick={
              handleCheckOut
            }
          >

            Check Out

          </Button>

          <Button

            size="large"

            icon={
              <FileTextOutlined />
            }

            onClick={() =>
              setOpenModal(true)
            }

          >

            Xin nghỉ

          </Button>

        </div>

      </div>

      {/* FILTER */}

      <Card className="rounded-4 border-0 shadow-sm mb-4">

        <Row gutter={[16, 16]}>

          <Col xs={24} md={6}>

            <label className="fw-semibold mb-2 d-block">

              Tháng

            </label>

            <Select
              value={thang}

              size="large"

              className="w-100"

              onChange={(v) =>
                setThang(v)
              }

              options={
                [...Array(12)]
                .map((_, i) => ({
                  value: i + 1,
                  label: `Tháng ${i + 1}`,
                }))
              }
            />

          </Col>

          <Col xs={24} md={6}>

            <label className="fw-semibold mb-2 d-block">

              Năm

            </label>

            <Select
              value={nam}

              size="large"

              className="w-100"

              onChange={(v) =>
                setNam(v)
              }

              options={[
                {
                  value: 2024,
                  label: "2024",
                },

                {
                  value: 2025,
                  label: "2025",
                },

                {
                  value: 2026,
                  label: "2026",
                },
              ]}
            />

          </Col>

          <Col xs={24} md={12}>

            <label className="fw-semibold mb-2 d-block">

              Tìm kiếm

            </label>

            <Input
              size="large"

              placeholder="Tìm theo ngày..."

              prefix={
                <SearchOutlined />
              }

              value={search}

              onChange={(e) =>
                handleSearch(
                  e.target.value
                )
              }
            />

          </Col>

        </Row>

      </Card>

      {/* STATS */}

      <Row gutter={[16, 16]}>

        <Col xs={24} md={8}>

          <Card className="rounded-4 border-0 shadow-sm">

            <Statistic
              title="Tổng ngày làm"

              value={
                filteredData.length
              }
            />

          </Card>

        </Col>

        <Col xs={24} md={8}>

          <Card className="rounded-4 border-0 shadow-sm">

            <Statistic
              title="Tổng giờ làm"

              value={
                filteredData.reduce(

                  (sum, item) =>

                    sum +
                    Number(
                      item.so_gio || 0
                    ),

                  0
                )
              }

              suffix="giờ"
            />

          </Card>

        </Col>

        <Col xs={24} md={8}>

          <Card className="rounded-4 border-0 shadow-sm">

            <Statistic
              title="Đi làm"

              value={
                filteredData.filter(
                  (i) =>
                    i.trang_thai ===
                    "Co_mat"
                ).length
              }
            />

          </Card>

        </Col>

      </Row>

      {/* TABLE */}

      <Card
        className="
          rounded-4
          border-0
          shadow-sm
          mt-4
        "
      >

        <Table
          rowKey="id"

          loading={loading}

          dataSource={filteredData}

          columns={columns}

          pagination={{
            pageSize: 8,
          }}
        />

      </Card>

      {/* MODAL XIN NGHỈ */}

      <Modal

        open={openModal}

        title="Đơn xin nghỉ"

        onCancel={() =>
          setOpenModal(false)
        }

        footer={null}
      >

        <Form
          layout="vertical"

          form={form}

          onFinish={
            handleXinNghi
          }
        >

          <Form.Item

            label="Từ ngày"

            name="tu_ngay"

            rules={[
              {
                required: true,
              },
            ]}
          >

            <DatePicker
              className="w-100"
            />

          </Form.Item>

          <Form.Item

            label="Đến ngày"

            name="den_ngay"

            rules={[
              {
                required: true,
              },
            ]}
          >

            <DatePicker
              className="w-100"
            />

          </Form.Item>

          <Form.Item

            label="Lý do"

            name="ly_do"

            rules={[
              {
                required: true,
              },
            ]}
          >

            <Input.TextArea
              rows={4}
            />

          </Form.Item>

          <Button

            type="primary"

            htmlType="submit"

            block

            size="large"
          >

            Gửi đơn

          </Button>

        </Form>

      </Modal>

    </div>
  );
}