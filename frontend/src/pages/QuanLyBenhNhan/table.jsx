import {
  Table,
  Button,
  Space
} from "antd";

import {
  EyeOutlined,
  EditOutlined,
  DeleteOutlined
} from "@ant-design/icons";

export default function TableBN({
  data,
  loading,
  onView,
  onEdit,
  onDelete
}) {
  const columns = [
    {
      title: "Mã BN",
      dataIndex: "id",
      width: 100
    },
    {
      title: "Họ tên",
      dataIndex: "ho_ten"
    },
    {
      title: "Ngày sinh",
      dataIndex: "ngay_sinh"
    },
    {
      title: "Giới tính",
      dataIndex: "gioi_tinh"
    },
    {
      title: "Điện thoại",
      dataIndex: "so_dien_thoai"
    },
    {
      title: "Địa chỉ",
      dataIndex: "dia_chi"
    },
    {
      title: "Hành động",
      width: 220,
      render: (_, record) => (
        <Space>
          <Button
            icon={<EyeOutlined />}
            onClick={() => onView(record)}
          >
            Chi tiết
          </Button>

          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          >
            Sửa
          </Button>

          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() =>
              onDelete(record.id)
            }
          >
            Xóa
          </Button>
        </Space>
      )
    }
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={data}
      loading={loading}
      pagination={{
        pageSize: 10,
        showSizeChanger: false
      }}
    />
  );
}