import { useEffect, useState } from "react";
import { Table, Input, Button, Popconfirm, message } from "antd";
import { Pencil, Trash2, Plus, Search } from "lucide-react";
import { getAll, remove } from "../../services/api";
import { FormDichVu } from "./FormDichVu";
import {
  PlusOutlined
} from "@ant-design/icons";
export default function QuanLyDichVu() {
  const [dichVus, setDichVus] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  
  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState(null);

  // =========================
  // FETCH DATA
  // =========================
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getAll("/dich-vu");
      setDichVus(
        Array.isArray(res) ? res : res?.data || []
      );
    } catch (err) {
      console.error(err);
      message.error("Không thể tải danh sách dịch vụ!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // =========================
  // DELETE
  // =========================
  const handleDelete = async (id) => {
    try {
      await remove("/dich-vu", id);
      message.success("Xóa dịch vụ thành công!");
      fetchData();
    } catch (err) {
      console.error(err);
      message.error("Xóa dịch vụ thất bại!");
    }
  };

  // =========================
  // FILTER DATA (SEARCH)
  // =========================
  const filteredData = dichVus.filter((item) =>
    item.ten_dich_vu?.toLowerCase().includes(search.toLowerCase())
  );

  // =========================
  // TABLE COLUMNS CONFIG
  // =========================
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 80,
    },
    {
      title: "Tên dịch vụ",
      dataIndex: "ten_dich_vu",
      key: "ten_dich_vu",
      render: (text) => <span className="font-semibold text-slate-800">{text}</span>,
    },
    {
      title: "Giá",
      dataIndex: "gia",
      key: "gia",
      render: (price) => (
        <span className="text-slate-700 font-medium">
          {Number(price).toLocaleString()} đ
        </span>
      ),
    },
    {
      title: "Mô tả",
      dataIndex: "mo_ta",
      key: "mo_ta",
      render: (text) => <span className="text-slate-500 line-clamp-2">{text || "—"}</span>,
    },
    {
      title: "Thao tác",
      key: "action",
      align: "center",
      width: 220,
      render: (_, record) => (
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => {
              setEditing(record);
              setOpenForm(true);
            }}
            className="border border-blue-500 text-blue-500 hover:bg-blue-50 px-4 py-1.5 rounded-xl flex items-center gap-1.5 text-sm font-medium transition-all"
          >
            <Pencil size={14} />
            Sửa
          </button>

          <Popconfirm
            title="Xóa dịch vụ"
            description="Bạn có chắc chắn muốn xóa dịch vụ này không?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
            okButtonProps={{ className: "bg-red-500 hover:bg-red-600 border-0" }}
          >
            <button className="border border-red-500 text-red-500 hover:bg-red-50 px-4 py-1.5 rounded-xl flex items-center gap-1.5 text-sm font-medium transition-all">
              <Trash2 size={14} />
              Xóa
            </button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 bg-slate-100 min-h-screen">
      <div className="bg-white rounded-3xl shadow-sm p-8">
        
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-800 uppercase tracking-tight">
              Quản lý dịch vụ
            </h1>
            <p className="text-slate-500 mt-1">
              Danh mục dịch vụ và bảng giá phòng khám
            </p>
          </div>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setEditing(null);
                setOpenForm(true);
              }}
            >
              Thêm dịch vụ
            </Button>
        </div>

        {/* SEARCH BAR */}
        <div className="flex gap-3 mb-6 max-w-xl">
          <Input
            placeholder="Tìm kiếm tên dịch vụ..."
            prefix={<Search size={18} className="text-slate-400 mr-1" />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-slate-50/50 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)] rounded-xl px-4 py-2.5 text-[15px] outline-none transition-all"
            allowClear
          />
        </div>

        {/* ANT DESIGN TABLE */}
        <div className="custom-antd-table">
          <Table
            columns={columns}
            dataSource={filteredData}
            rowKey="id"
            loading={loading}
            pagination={{
              defaultPageSize: 10,
              showSizeChanger: true,
              pageSizeOptions: ["10", "20", "50"],
              className: "pt-4",
            }}
          />
        </div>
      </div>

      {/* MODAL FORM */}
      {openForm && (
        <FormDichVu
          editing={editing}
          onClose={() => {
            setOpenForm(false);
            setEditing(null);
          }}
          onSuccess={fetchData}
        />
      )}

      {/* Kiểu dáng CSS cho Table đồng bộ style SaaS */}
      <style jsx global>{`
        .custom-antd-table .ant-table {
          border: 1px solid #f1f5f9;
          border-radius: 16px;
          overflow: hidden;
        }
        .custom-antd-table .ant-table-thead > tr > th {
          background-color: #f8fafc !important;
          color: #475569 !important;
          font-weight: 600 !important;
          border-bottom: 1px solid #e2e8f0 !important;
          padding: 16px !important;
        }
        .custom-antd-table .ant-table-tbody > tr > td {
          padding: 16px !important;
          border-bottom: 1px solid #f1f5f9 !important;
        }
        .custom-antd-table .ant-table-tbody > tr:hover > td {
          background-color: #f8fafc !important;
        }
        .custom-antd-table .ant-pagination-item-active {
          border-color: #3b82f6 !important;
        }
        .custom-antd-table .ant-pagination-item-active a {
          color: #3b82f6 !important;
        }
      `}</style>
    </div>
  );
}