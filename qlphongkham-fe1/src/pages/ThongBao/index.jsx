
import React, {
  useEffect,
  useState,
} from "react";

import {
  Card,
  Table,
  Tag,
  Button,
  message,
  Popconfirm,
  Input,
  Tabs,
  Select,
} from "antd";

import {
  ArrowLeftOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  SendOutlined,
} from "@ant-design/icons";

import {
  useNavigate,
} from "react-router-dom";

import {
  getAll,
  updateData,
  create,
  deleteData,
} from "../../services/api";

export default function QuanLyThongBaoAdmin() {

  const navigate =
    useNavigate();

  const [loading,
    setLoading] =
    useState(false);

  const [donData,
    setDonData] =
    useState([]);

  const [thongBaoData,
    setThongBaoData] =
    useState([]);

  const [filteredData,
    setFilteredData] =
    useState([]);

  const [tieuDe,
    setTieuDe] =
    useState("");

  const [noiDung,
    setNoiDung] =
    useState("");

  const [activeTab,
    setActiveTab] =
    useState("1");

  const [filter,
    setFilter] =
    useState("all");

  const [selectedRole,
    setSelectedRole] =
    useState("all");

  // =========================
  // FETCH
  // =========================

  useEffect(() => {

    fetchDon();

    fetchThongBao();

  }, []);

  const fetchDon =
  async () => {

    try {

      setLoading(true);

      const res =
        await getAll(
          "/don-xin-nghi"
        );

      const finalData =

        Array.isArray(res)

          ? res

          : res.data || [];

      setDonData(finalData);

    } catch (error) {

      console.log(error);

      message.error(
        "Không tải được đơn"
      );

    } finally {

      setLoading(false);
    }
  };

  const fetchThongBao =
  async () => {

    try {

      const res =
        await getAll(
          "/thong-bao"
        );

      const finalData =

        Array.isArray(res)

          ? res

          : res.data || [];

      setThongBaoData(
        finalData
      );

      setFilteredData(
        finalData
      );

    } catch (error) {

      console.log(error);
    }
  };

  // =========================
  // FILTER
  // =========================

  const handleFilter = (
    value
  ) => {

    setFilter(value);

    if (value === "all") {

      setFilteredData(
        thongBaoData
      );

      return;
    }

    const filtered =
      thongBaoData.filter(
        (i) =>

          value === "read"

            ? i.da_doc

            : !i.da_doc
      );

    setFilteredData(
      filtered
    );
  };

  // =========================
  // DUYỆT
  // =========================

  const handleDuyet =
  async (id) => {

    try {

      await updateData(

        `/don-xin-nghi/duyet/${id}`
      );

      message.success(
        "Đã duyệt đơn"
      );

      fetchDon();

    } catch (error) {

      console.log(error);

      message.error(
        "Duyệt thất bại"
      );
    }
  };

  // =========================
  // TỪ CHỐI
  // =========================

  const handleTuChoi =
  async (id) => {

    try {

      await updateData(

        `/don-xin-nghi/tu-choi/${id}`
      );

      message.success(
        "Đã từ chối đơn"
      );

      fetchDon();

    } catch (error) {

      console.log(error);
    }
  };

  // =========================
  // GỬI THÔNG BÁO
  // =========================

  const handleGuiThongBao =
  async () => {

    try {

      await create(

        "/thong-bao",

        {
          tieu_de:
            tieuDe,

          noi_dung:
            noiDung,

          doi_tuong:
            selectedRole,
        }
      );

      message.success(
        "Gửi thông báo thành công"
      );

      setTieuDe("");

      setNoiDung("");

      setSelectedRole(
        "all"
      );

      fetchThongBao();

    } catch (error) {

      console.log(error);

      message.error(
        "Gửi thất bại"
      );
    }
  };

  // =========================
  // XÓA THÔNG BÁO
  // =========================

  const handleDelete =
  async (id) => {

    try {

      await deleteData(
        `/thong-bao/${id}`
      );

      message.success(
        "Xóa thành công"
      );

      fetchThongBao();

    } catch (error) {

      console.log(error);
    }
  };

  // =========================
  // TABLE ĐƠN
  // =========================

  const donColumns = [

    {
      title: "Nhân viên",

      render: (_, record) =>

        record.tai_khoan
        ?.ho_ten,
    },

    {
      title: "Từ ngày",

      dataIndex:
        "tu_ngay",
    },

    {
      title: "Đến ngày",

      dataIndex:
        "den_ngay",
    },

    {
      title: "Lý do",

      dataIndex:
        "ly_do",
    },

    {
      title: "Trạng thái",

      render: (_, record) => {

        let color =
          "gold";

        let text =
          "Chờ duyệt";

        if (
          record.trang_thai
          === "da_duyet"
        ) {

          color =
            "green";

          text =
            "Đã duyệt";
        }

        if (
          record.trang_thai
          === "tu_choi"
        ) {

          color =
            "red";

          text =
            "Từ chối";
        }

        return (

          <Tag color={color}>

            {text}

          </Tag>
        );
      },
    },

    {
      title: "Hành động",

      render: (_, record) => (

        <div
          className="
            d-flex
            gap-2
          "
        >

          {
            record.trang_thai
            === "cho_duyet" && (

              <>

                <Popconfirm

                  title="Duyệt đơn?"

                  onConfirm={() =>
                    handleDuyet(
                      record.id
                    )
                  }
                >

                  <Button

                    type="primary"

                    icon={
                      <CheckCircleOutlined />
                    }

                  >

                    Duyệt

                  </Button>

                </Popconfirm>

                <Popconfirm

                  title="Từ chối đơn?"

                  onConfirm={() =>
                    handleTuChoi(
                      record.id
                    )
                  }
                >

                  <Button

                    danger

                    icon={
                      <CloseCircleOutlined />
                    }

                  >

                    Từ chối

                  </Button>

                </Popconfirm>

              </>

            )
          }

        </div>
      ),
    },
  ];

  // =========================
  // TABLE THÔNG BÁO
  // =========================

  const thongBaoColumns = [

    {
      title: "Tiêu đề",

      dataIndex:
        "tieu_de",
    },

    {
      title: "Nội dung",

      dataIndex:
        "noi_dung",
    },

    {
      title: "Loại",

      render: (_, record) => (

        <Tag color="blue">

          {
            record.loai
          }

        </Tag>
      ),
    },

    {
      title: "Đã đọc",

      render: (_, record) => (

        record.da_doc

        ? (

          <Tag color="green">

            Đã đọc

          </Tag>
        )

        : (

          <Tag color="gold">

            Chưa đọc

          </Tag>
        )
      ),
    },

    {
      title: "Hành động",

      render: (_, record) => (

        <Popconfirm

          title="Xóa thông báo?"

          onConfirm={() =>
            handleDelete(
              record.id
            )
          }
        >

          <Button

            danger

            icon={
              <CloseCircleOutlined />
            }

          >

            Xóa

          </Button>

        </Popconfirm>
      ),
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

      <div
        className="
          d-flex
          justify-content-between
          align-items-start
          mb-4
        "
      >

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
              paddingLeft: 0,
              marginBottom: 10,
            }}
          >

            Quay lại

          </Button>

          <h2 className="fw-bold">

            Quản lý thông báo

          </h2>

          <div className="text-secondary">

            Duyệt đơn nghỉ và gửi thông báo hệ thống

          </div>

        </div>

      </div>

      {/* TABS */}

      <Card
        className="
          rounded-4
          border-0
          shadow-sm
        "
      >

        <Tabs

          activeKey={activeTab}

          onChange={setActiveTab}

          items={[

            // =========================
            // DUYỆT ĐƠN
            // =========================

            {
              key: "1",

              label:
                "Duyệt đơn nghỉ",

              children: (

                <Table

                  rowKey="id"

                  loading={loading}

                  dataSource={donData}

                  columns={donColumns}

                  pagination={{
                    pageSize: 8,
                  }}
                />
              ),
            },

            // =========================
            // TẠO THÔNG BÁO
            // =========================

            {
              key: "2",

              label:
                "Tạo thông báo",

              children: (

                <Card
                  className="
                    border-0
                    shadow-sm
                  "
                >

                  <div className="mb-3">

                    <label className="fw-semibold mb-2">

                      Tiêu đề

                    </label>

                    <Input

                      value={tieuDe}

                      onChange={(e) =>
                        setTieuDe(
                          e.target.value
                        )
                      }

                    />

                  </div>

                  <div className="mb-3">

                    <label className="fw-semibold mb-2">

                      Nội dung

                    </label>

                    <Input.TextArea

                      rows={5}

                      value={noiDung}

                      onChange={(e) =>
                        setNoiDung(
                          e.target.value
                        )
                      }

                    />

                  </div>

                  <div className="mb-4">

                    <label className="fw-semibold mb-2">

                      Gửi đến

                    </label>

                    <Select

                      className="w-100"

                      value={selectedRole}

                      onChange={
                        setSelectedRole
                      }

                      options={[

                        {
                          value: "bac_si",
                          label: "Bác sĩ",
                        },

                        {
                          value: "le_tan",
                          label: "Lễ tân",
                        },

                        {
                          value: "thu_ngan",
                          label: "Thu ngân",
                        },

                        {
                          value: "benh_nhan",
                          label: "Bệnh nhân",
                        },

                        {
                          value: "all",
                          label: "Tất cả",
                        },
                      ]}
                    />

                  </div>

                  <Button

                    type="primary"

                    size="large"

                    icon={
                      <SendOutlined />
                    }

                    onClick={
                      handleGuiThongBao
                    }
                  >

                    Gửi thông báo

                  </Button>

                </Card>
              ),
            },

            // =========================
            // THÔNG BÁO ĐÃ GỬI
            // =========================

            {
              key: "3",

              label:
                "Thông báo đã gửi",

              children: (

                <>
                  <div
                    className="
                      d-flex
                      justify-content-end
                      mb-3
                    "
                  >

                    <Select

                      value={filter}

                      style={{
                        width: 180,
                      }}

                      onChange={
                        handleFilter
                      }

                      options={[

                        {
                          value: "all",
                          label: "Tất cả",
                        },

                        {
                          value: "read",
                          label: "Đã đọc",
                        },

                        {
                          value: "unread",
                          label: "Chưa đọc",
                        },
                      ]}
                    />

                  </div>

                  <Table

                    rowKey="id"

                    dataSource={
                      filteredData
                    }

                    columns={
                      thongBaoColumns
                    }

                    pagination={{
                      pageSize: 8,
                    }}
                  />
                </>
              ),
            },
          ]}
        />

      </Card>

    </div>
  );
}
