import { useEffect, useState } from "react";
import {
  Table,
  Button,
  Space,
  Modal,
  Form,
  Input,
  Select,
  message,
  Card,
  Tabs,
  Tag,
  Row,
  Col,
  Typography
} from "antd";

import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  SearchOutlined
} from "@ant-design/icons";

import {
  getAll,
  create,
  update,
  remove
} from "../../services/api";

const { Option } = Select;
const { Title } = Typography;
export default function BenhNhan() {

  /**
   * =========================
   * STATE
   * =========================
   */
  

  const [patients, setPatients] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [open, setOpen] =
    useState(false);

  const [editing, setEditing] =
    useState(null);

  const [searchText, setSearchText] =
    useState("");

  const [detailOpen, setDetailOpen] =
    useState(false);

  const [selectedPatient, setSelectedPatient] =
    useState(null);

  const [form] = Form.useForm();

  /**
   * =========================
   * LOAD DATA
   * =========================
   */

  const fetchPatients = async () => {

    try {

      setLoading(true);

      const res = await getAll(
        "/benhnhan"
      );

      setPatients(res || []);

    } catch (err) {

      console.log(err);

      message.error(
        err.message ||
        "Không tải được dữ liệu"
      );

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchPatients();

  }, []);

  /**
   * =========================
   * DETAIL
   * =========================
   */

  const handleViewDetail =
    async (record) => {

      try {

        const res = await getAll(

          `/benhnhan/${record.id}`
        );

        setSelectedPatient(res);

        setDetailOpen(true);

      } catch (err) {

        console.log(err);

        message.error(
          "Không tải được hồ sơ"
        );
      }
    };

  /**
   * =========================
   * ADD
   * =========================
   */

  const handleAdd = () => {

    setEditing(null);

    form.resetFields();

    setOpen(true);
  };

  /**
   * =========================
   * EDIT
   * =========================
   */

  const handleEdit = (record) => {

    setEditing(record);

    form.setFieldsValue({

      name:
        record.ho_ten,

      birth:
        record.ngay_sinh,

      gender:
        record.gioi_tinh,

      phone:
        record.so_dien_thoai,

      location:
        record.dia_chi,
    });

    setOpen(true);
  };

  /**
   * =========================
   * DELETE
   * =========================
   */

  const handleDelete = (id) => {

    Modal.confirm({

      title:
        "Xóa bệnh nhân",

      content:
        "Bạn có chắc muốn xóa?",

      okText:
        "Xóa",

      cancelText:
        "Hủy",

      okButtonProps: {
        danger: true
      },

      onOk: async () => {

        try {

          await remove(
            "/benhnhan",
            id
          );

          message.success(
            "Xóa thành công"
          );

          fetchPatients();

        } catch (err) {

          console.log(err);

          message.error(
            err.message ||
            "Xóa thất bại"
          );
        }
      }
    });
  };

  /**
   * =========================
   * SAVE
   * =========================
   */

  const handleSubmit = async () => {

    try {

      const values =
        await form.validateFields();

      const payload = {

        name:
          values.name,

        birth:
          values.birth,

        gender:
          values.gender,

        phone:
          values.phone,

        location:
          values.location,
      };

      if (editing) {

        await update(

          "/benhnhan",

          editing.id,

          payload
        );

        message.success(
          "Cập nhật thành công"
        );

      } else {

        const res = await create(

          "/benhnhan",

          payload
        );

        if (
          res.message ===
          "Bệnh nhân đã tồn tại"
        ) {

          message.warning(
            "Bệnh nhân đã tồn tại!"
          );

          handleViewDetail(
            res.data
          );

        } else {

          message.success(
            "Thêm bệnh nhân thành công"
          );
        }
      }

      setOpen(false);

      form.resetFields();

      fetchPatients();

    } catch (err) {

      console.log(err);

      message.error(
        err.message ||
        "Lưu dữ liệu thất bại"
      );
    }
  };

  /**
   * =========================
   * FILTER
   * =========================
   */

  const filteredPatients =
    patients.filter((item) => {

      const keyword =
        searchText.toLowerCase();

      return (

        item.ho_ten
          ?.toLowerCase()
          .includes(keyword)

        ||

        item.id
          ?.toString()
          .includes(keyword)

        ||

        item.dia_chi
          ?.toLowerCase()
          .includes(keyword)

        ||

        item.so_dien_thoai
          ?.toLowerCase()
          .includes(keyword)
      );
    });

  /**
   * =========================
   * COLUMNS
   * =========================
   */

  const columns = [

    {
      title: "Mã BN",
      dataIndex: "id",
      width: 100
    },

    {
      title: "Họ tên",
      dataIndex: "ho_ten",
    },

    {
      title: "Ngày sinh",
      dataIndex: "ngay_sinh",
      render: (value) =>
        value || "—"
    },

    {
      title: "Giới tính",
      dataIndex: "gioi_tinh",
      render: (value) =>
        value || "—"
    },

    {
      title: "Điện thoại",
      dataIndex: "so_dien_thoai",
      render: (value) =>
        value || "—"
    },

    {
      title: "Địa chỉ",
      dataIndex: "dia_chi",
      render: (value) =>
        value || "—"
    },

    {
      title: "Hành động",

      width: 220,

      render: (_, record) => (

        <Space>

          <Button
            icon={<EyeOutlined />}
            onClick={() =>
              handleViewDetail(record)
            }
          >
            Chi tiết
          </Button>

          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() =>
              handleEdit(record)
            }
          >
            Sửa
          </Button>

          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() =>
              handleDelete(record.id)
            }
          >
            Xóa
          </Button>

        </Space>
      )
    }
  ];

  return (

    <div className="p-6 bg-slate-100 min-h-screen">
      <Row justify="space-between" align="middle" className="mb-6">
            <Col><Title level={3}>Quản lý bệnh nhân </Title></Col>
            <Col>
              <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAdd}>
              Thêm bệnh nhân
              </Button>
            </Col>
      </Row>

      <Card

      >

        {/* SEARCH */}

        <div className="mb-4">

          <Input
            placeholder="Tìm theo tên, mã bệnh nhân, số điện thoại..."
            prefix={<SearchOutlined />}
            className="w-80"
            value={searchText}
            onChange={(e) =>
              setSearchText(
                e.target.value
              )
            }
          />

        </div>

        {/* TABLE */}

        <Table

          rowKey="id"

          columns={columns}

          dataSource={filteredPatients}

          loading={loading}

          pagination={{

            pageSize: 10,

            showSizeChanger: false
          }}

          rowClassName={() =>

            "cursor-pointer hover:bg-slate-100"
          }

          onRow={(record) => ({

            onClick: () => {

              handleViewDetail(record);
            },
          })}
        />

        {/* ADD / EDIT */}

        <Modal

          title={

            editing

              ? "Cập nhật bệnh nhân"

              : "Thêm bệnh nhân"
          }

          open={open}

          onCancel={() => {

            setOpen(false);

            form.resetFields();
          }}

          onOk={handleSubmit}

          okText="Lưu"

          cancelText="Hủy"
        >

          <Form
            form={form}
            layout="vertical"
          >

            <Form.Item

              label="Họ tên"

              name="name"

              rules={[

                {
                  required: true,

                  message:
                    "Vui lòng nhập họ tên"
                }
              ]}
            >

              <Input />

            </Form.Item>

            <Form.Item
              label="Ngày sinh"
              name="birth"
            >

              <Input type="date" />

            </Form.Item>

            <Form.Item
              label="Giới tính"
              name="gender"
            >

              <Select>

                <Option value="Nam">
                  Nam
                </Option>

                <Option value="Nữ">
                  Nữ
                </Option>

              </Select>

            </Form.Item>

            <Form.Item
              label="Số điện thoại"
              name="phone"
            >

              <Input />

            </Form.Item>

            <Form.Item
              label="Địa chỉ"
              name="location"
            >

              <Input />

            </Form.Item>

          </Form>

        </Modal>

        {/* DETAIL */}

        <Modal

          title="Hồ sơ bệnh án"

          open={detailOpen}

          footer={null}

          width={1200}

          onCancel={() =>
            setDetailOpen(false)
          }
        >

          {selectedPatient && (

            <div className="space-y-6">

              {/* THÔNG TIN */}

              <Card>

                <div className="grid grid-cols-3 gap-4">

                  <div>

                    <p className="text-slate-500">
                      Họ tên
                    </p>

                    <h2 className="font-semibold text-lg">

                      {
                        selectedPatient.ho_ten
                      }

                    </h2>

                  </div>

                  <div>

                    <p className="text-slate-500">
                      Số điện thoại
                    </p>

                    <h2 className="font-semibold">

                      {
                        selectedPatient.so_dien_thoai
                        || "—"
                      }

                    </h2>

                  </div>

                  <div>

                    <p className="text-slate-500">
                      Email
                    </p>

                    <h2 className="font-semibold">

                      {
                        selectedPatient
                          ?.tai_khoan
                          ?.email

                        || "Chưa có tài khoản"
                      }

                    </h2>

                  </div>

                  <div>

                    <p className="text-slate-500">
                      Ngày sinh
                    </p>

                    <h2 className="font-semibold">

                      {
                        selectedPatient.ngay_sinh
                        || "—"
                      }

                    </h2>

                  </div>

                  <div>

                    <p className="text-slate-500">
                      Giới tính
                    </p>

                    <h2 className="font-semibold">

                      {
                        selectedPatient.gioi_tinh
                        || "—"
                      }

                    </h2>

                  </div>

                  <div>

                    <p className="text-slate-500">
                      Địa chỉ
                    </p>

                    <h2 className="font-semibold">

                      {
                        selectedPatient.dia_chi
                        || "—"
                      }

                    </h2>

                  </div>

                </div>

              </Card>

              {/* THỐNG KÊ */}

              <div className="grid grid-cols-5 gap-4">

                <Card>

                  <p className="text-slate-500">
                    Lần khám
                  </p>

                  <h2 className="text-2xl font-bold">

                    {
                      selectedPatient
                        ?.thong_ke
                        ?.tong_lan_kham
                    }

                  </h2>

                </Card>

                <Card>

                  <p className="text-slate-500">
                    Lịch hẹn
                  </p>

                  <h2 className="text-2xl font-bold">

                    {
                      selectedPatient
                        ?.thong_ke
                        ?.tong_lich_hen
                    }

                  </h2>

                </Card>

                <Card>

                  <p className="text-slate-500">
                    Đơn thuốc
                  </p>

                  <h2 className="text-2xl font-bold">

                    {
                      selectedPatient
                        ?.thong_ke
                        ?.tong_don_thuoc
                    }

                  </h2>

                </Card>

                <Card>

                  <p className="text-slate-500">
                    Chỉ định
                  </p>

                  <h2 className="text-2xl font-bold">

                    {
                      selectedPatient
                        ?.thong_ke
                        ?.tong_chi_dinh
                    }

                  </h2>

                </Card>

                <Card>

                  <p className="text-slate-500">
                    Tiếp đón
                  </p>

                  <h2 className="text-2xl font-bold">

                    {
                      selectedPatient
                        ?.thong_ke
                        ?.tong_tiep_don
                    }

                  </h2>

                </Card>

              </div>

              {/* TAB */}

              <Tabs

                items={[

                  {
                    key: "1",

                    label: "Lịch sử khám",

                    children: (

                      <Table

                        rowKey="id"

                        pagination={false}

                        dataSource={
                          selectedPatient
                            ?.lich_su_kham || []
                        }

                        columns={[

                          {
                            title: "Ngày khám",
                            dataIndex: "created_at",
                          },

                          {
                            title: "Kết luận",
                            dataIndex: "ket_luan",
                          },

                          {
                            title: "Trạng thái",
                            dataIndex: "trang_thai",

                            render: (value) => (

                              <Tag color="blue">
                                {value}
                              </Tag>
                            )
                          }
                        ]}
                      />
                    )
                  },

                  {
                    key: "2",

                    label: "Lịch hẹn",

                    children: (

                      <Table

                        rowKey="id"

                        pagination={false}

                        dataSource={
                          selectedPatient
                            ?.dat_lich || []
                        }

                        columns={[

                          {
                            title: "Ngày hẹn",
                            dataIndex: "ngay_hen",
                          },

                          {
                            title: "Giờ hẹn",
                            dataIndex: "gio_hen",
                          },

                          {
                            title: "Trạng thái",
                            dataIndex: "trang_thai",
                          }
                        ]}
                      />
                    )
                  },

                  {
                    key: "3",

                    label: "Đơn thuốc",

                    children: (

                      <Table

                        rowKey="id"

                        pagination={false}

                        dataSource={
                          selectedPatient
                            ?.don_thuoc || []
                        }

                        columns={[

                          {
                            title: "Ngày kê",
                            dataIndex: "created_at",
                          },

                          {
                            title: "Ghi chú",
                            dataIndex: "ghi_chu",
                          }
                        ]}
                      />
                    )
                  },

                  {
                    key: "4",

                    label: "Chỉ định",

                    children: (

                      <Table

                        rowKey="id"

                        pagination={false}

                        dataSource={
                          selectedPatient
                            ?.chi_dinh || []
                        }

                        columns={[

                          {
                            title: "Tên chỉ định",
                            dataIndex: "ten_chi_dinh",
                          },

                          {
                            title: "Kết quả",
                            dataIndex: "ket_qua",
                          }
                        ]}
                      />
                    )
                  }
                ]}
              />

            </div>
          )}

        </Modal>

      </Card>

    </div>
  );
}