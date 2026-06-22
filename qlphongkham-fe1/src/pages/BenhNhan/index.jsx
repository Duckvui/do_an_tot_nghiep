import { useEffect, useState } from "react";
import { Table, Button, Space, Modal, Form, Input, message, Card } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, SearchOutlined } from "@ant-design/icons";
import { getAll, create, update, remove } from "../../services/api";
import { PatientModal } from "./PatientModal";
import { PatientDetail } from "./PatientDetail";
import AppTable from "../../components/common/AppTable";
export default function BenhNhan() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [form] = Form.useForm();

  const fetchPatients = async () => {
    setLoading(true);
    try {
      const res = await getAll("/benhnhan");
      setPatients(res || []);
    } catch (err) { message.error("Không tải được dữ liệu"); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchPatients(); }, []);

  const handleViewDetail = async (record) => {
    const res = await getAll(`/benhnhan/${record.id}`);
    setSelectedPatient(res);
    setDetailOpen(true);
  };

  const handleEdit = (record) => {
    setEditing(record);
    form.setFieldsValue({ name: record.ho_ten, birth: record.ngay_sinh, gender: record.gioi_tinh, phone: record.so_dien_thoai, location: record.dia_chi });
    setOpen(true);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    if (editing) await update("/benhnhan", editing.id, values);
    else await create("/benhnhan", values);
    setOpen(false);
    fetchPatients();
  };

  const handleDelete = (id) => {
    Modal.confirm({ title: "Xóa bệnh nhân", onOk: async () => { await remove("/benhnhan", id); fetchPatients(); } });
  };

  const filtered = patients.filter(i => (i.ho_ten?.toLowerCase() + i.id + i.dia_chi)?.includes(searchText.toLowerCase()));

  const columns = [
    { title: "Mã BN", dataIndex: "id" },
    { title: "Họ tên", dataIndex: "ho_ten" },
    { title: "Hành động", render: (_, r) => (
      <Space>
        <Button icon={<EyeOutlined />} onClick={() => handleViewDetail(r)}>Chi tiết</Button>
        <Button type="primary" icon={<EditOutlined />} onClick={() => handleEdit(r)}>Sửa</Button>
        <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id)}>Xóa</Button>
      </Space>
    )}
  ];

  return (
    <div className="p-6">
      <Card title="Quản lý bệnh nhân" extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => {setEditing(null); form.resetFields(); setOpen(true);}}>Thêm</Button>}>
        <Input className="mb-4 w-80" prefix={<SearchOutlined />} onChange={(e) => setSearchText(e.target.value)} />
        <AppTable
          columns={columns}
          data={filtered}
          loading={loading}
      />
      </Card>
      <PatientModal open={open} editing={editing} form={form} onCancel={() => setOpen(false)} onOk={handleSubmit} />
      <PatientDetail open={detailOpen} patient={selectedPatient} onClose={() => setDetailOpen(false)} />
    </div>
  );
}