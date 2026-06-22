import { Table, Button, Space } from "antd";
import { EditOutlined, DeleteOutlined, EyeOutlined } from "@ant-design/icons";

export const PatientTable = ({ patients, loading, onView, onEdit, onDelete }) => {
  const columns = [
    { title: "Mã BN", dataIndex: "id", width: 100 },
    { title: "Họ tên", dataIndex: "ho_ten" },
    { title: "Ngày sinh", dataIndex: "ngay_sinh", render: (v) => v || "—" },
    { title: "Giới tính", dataIndex: "gioi_tinh", render: (v) => v || "—" },
    { title: "Điện thoại", dataIndex: "so_dien_thoai", render: (v) => v || "—" },
    { title: "Địa chỉ", dataIndex: "dia_chi", render: (v) => v || "—" },
    {
      title: "Hành động",
      width: 220,
      render: (_, record) => (
        <Space>
          <Button icon={<EyeOutlined />} onClick={() => onView(record)}>Chi tiết</Button>
          <Button type="primary" icon={<EditOutlined />} onClick={() => onEdit(record)}>Sửa</Button>
          <Button danger icon={<DeleteOutlined />} onClick={() => onDelete(record.id)}>Xóa</Button>
        </Space>
      )
    }
  ];

  return <Table rowKey="id" columns={columns} dataSource={patients} loading={loading} onRow={(record) => ({ onClick: () => onView(record) })} />;
};