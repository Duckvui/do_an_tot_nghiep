import React, { useEffect, useState } from "react";
import { Card, Tabs, Select, message, Modal, Form, DatePicker, Input, Button, Drawer, Tag, Empty, Spin } from "antd";
import { BellOutlined, DeleteOutlined, ArrowLeftOutlined, FileTextOutlined, MailOutlined, InboxOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { getAll, updateData, deleteData, create } from "../../services/api";

export default function ThongBao() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filter, setFilter] = useState("all");
  const [openModal, setOpenModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getAll("/nguoi-dung-thong-bao");
      const finalData = Array.isArray(res) ? res : res.data || [];
      setData(finalData);
      setFilteredData(finalData);
    } catch (error) { message.error("Lỗi tải thông báo"); } finally { setLoading(false); }
  };

  const handleItemClick = (item) => {
    if (!item.da_doc) {
      handleDaDoc(item.id);
      setData(prev => prev.map(i => i.id === item.id ? {...i, da_doc: true} : i));
      setFilteredData(prev => prev.map(i => i.id === item.id ? {...i, da_doc: true} : i));
    }
    setSelectedItem(item);
  };

  const handleDaDoc = async (id) => {
    try { await updateData(`/nguoi-dung-thong-bao/da-doc/${id}`); } catch (error) { console.log(error); }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    try {
      await deleteData(`/nguoi-dung-thong-bao/${id}`);
      setData(data.filter(i => i.id !== id));
      setFilteredData(filteredData.filter(i => i.id !== id));
      message.success("Đã xóa");
    } catch (error) { message.error("Thất bại"); }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      {/* HEADER SECTION */}
      <div className="mx-auto max-w-5xl">
        <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} className="mb-4 hover:bg-gray-200">
          Quay lại
        </Button>
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Thông báo</h1>
            <p className="text-gray-500">Cập nhật những thông tin mới nhất từ hệ thống</p>
          </div>
          <Button type="primary" size="large" icon={<FileTextOutlined />} className="bg-blue-600 rounded-xl" onClick={() => setOpenModal(true)}>
            Xin nghỉ
          </Button>
        </div>

        {/* CONTROLS */}
        <div className="flex items-center justify-between bg-white p-3 rounded-2xl shadow-sm border border-gray-100 mb-6">
          <Tabs defaultActiveKey="1" items={[{ key: "1", label: "Tất cả", icon: <InboxOutlined /> }]} className="m-0" />
          <Select value={filter} className="w-32" onChange={(v) => {
            setFilter(v);
            setFilteredData(v === "all" ? data : data.filter(i => v === "read" ? i.da_doc : !i.da_doc));
          }} options={[{value: "all", label: "Tất cả"}, {value: "read", label: "Đã đọc"}, {value: "unread", label: "Chưa đọc"}]} />
        </div>

        {/* LIST */}
        <div className="space-y-3">
          {loading ? <div className="text-center py-10"><Spin size="large" /></div> : 
           filteredData.length === 0 ? <Empty className="py-20" description="Không có thông báo mới" /> :
           filteredData.map((item) => (
            <div key={item.id} onClick={() => handleItemClick(item)} 
                 className={`group flex items-center p-4 rounded-2xl cursor-pointer transition-all duration-300 border ${!item.da_doc ? "bg-white border-blue-100 shadow-md shadow-blue-50" : "bg-gray-50 border-transparent hover:bg-white hover:shadow-sm"}`}>
              
              <div className={`p-3 rounded-xl mr-4 ${!item.da_doc ? "bg-blue-50 text-blue-600" : "bg-gray-200 text-gray-500"}`}>
                <MailOutlined className="text-xl" />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className={`truncate font-semibold ${!item.da_doc ? "text-gray-900" : "text-gray-600"}`}>{item.thong_bao?.tieu_de}</p>
                <p className="truncate text-sm text-gray-500 mt-0.5">{item.thong_bao?.noi_dung}</p>
              </div>

              <div className="ml-4 flex items-center gap-3">
                {!item.da_doc && <span className="flex h-2 w-2 rounded-full bg-blue-500" />}
                <Button type="text" danger icon={<DeleteOutlined />} className="opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => handleDelete(item.id, e)} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DRAWER CHI TIẾT */}
      <Drawer title={<span className="text-lg">Chi tiết thông báo</span>} width={450} onClose={() => setSelectedItem(null)} open={!!selectedItem}>
        {selectedItem && (
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-2xl text-blue-900">
              <h3 className="font-bold text-xl mb-1">{selectedItem.thong_bao?.tieu_de}</h3>
              <p className="text-sm opacity-70">Nhận lúc: {new Date().toLocaleTimeString()}</p>
            </div>
            <div className="text-gray-700 leading-relaxed p-2">{selectedItem.thong_bao?.noi_dung}</div>
          </div>
        )}
      </Drawer>

      <Modal title="Đơn xin nghỉ" open={openModal} onCancel={() => setOpenModal(false)} footer={null} centered>
        {/* Form... */}
      </Modal>
    </div>
  );
}