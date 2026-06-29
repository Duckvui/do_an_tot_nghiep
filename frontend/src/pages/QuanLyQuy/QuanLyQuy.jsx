
import React, { useEffect, useState } from 'react';
import {
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  Receipt,
  CalendarCheck,
  Loader2,
  AlertCircle,
  Plus,
  ChevronUp,
  ChevronDown,
  X,
  Search
} from 'lucide-react';

import { getAll, create } from '../../services/api';
import { message,Typography } from 'antd';

export default function QuanLyQuy() {
const { Title } = Typography;
  const [quy, setQuy] = useState(null);

  const [giaoDich, setGiaoDich] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const [isTableVisible, setIsTableVisible] = useState(true);

  const [caLamViec, setCaLamViec] = useState(null);

  const [showModal, setShowModal] = useState(false);

  const [searchDate, setSearchDate] = useState('');

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const [formData, setFormData] = useState({

    loai_phieu: 'thu',

    so_tien: '',

    ly_do: ''
  });

  // =========================
  // FETCH DATA
  // =========================

  const fetchData = async () => {

    setLoading(true);

    try {

      const [quyRes, gdRes, caRes] = await Promise.all([

        getAll('/quy'),

        getAll('/giao-dich-quy'),

        getAll('/ca-dang-mo')
      ]);

      setQuy(
        Array.isArray(quyRes)
          ? quyRes[0]
          : (quyRes?.data || null)
      );

      setGiaoDich(
        Array.isArray(gdRes)
          ? gdRes
          : (gdRes?.data || [])
      );

      setCaLamViec(caRes || null);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchData();

  }, []);

  // =========================
  // TẠO PHIẾU
  // =========================

  const handleTaoPhieu = async (e) => {

    e.preventDefault();

    if (!caLamViec?.id) {

      message.error(
        "Bạn chưa điểm danh hoặc ca làm việc chưa mở!"
      );

      return;
    }

    try {

      await create('/phieu-thu-chi-ca', {

        ...formData,

        ca_id: caLamViec.id
      });

      message.success(
        "Tạo phiếu thu chi thành công!"
      );

      setShowModal(false);

      setFormData({

        loai_phieu: 'thu',

        so_tien: '',

        ly_do: ''
      });

      fetchData();

    } catch (err) {

      message.error(
        "Lỗi khi tạo phiếu: " + err.message
      );
    }
  };

  // =========================
  // THỐNG KÊ
  // =========================

  const tongThu = giaoDich

    .filter(item =>
      ['Thanh_toan', 'Nap_quy', 'thu']
        .includes(item.loai_phieu || item.loai)
    )

    .reduce(
      (sum, item) =>
        sum + Number(item.so_tien || 0),
      0
    );

  const tongChi = giaoDich

    .filter(item =>
      ['Rut_quy', 'Chi_tieu', 'chi', 'chi_ngoai']
        .includes(item.loai_phieu || item.loai)
    )

    .reduce(
      (sum, item) =>
        sum + Number(item.so_tien || 0),
      0
    );

  // =========================
  // FILTER THEO NGÀY
  // =========================

  const filteredGiaoDich = giaoDich.filter((item) => {

    if (!searchDate) return true;

    if (!item.created_at) return false;

    const itemDate = new Date(item.created_at)
      .toISOString()
      .split('T')[0];

    return itemDate === searchDate;
  });

  // =========================
  // PHÂN TRANG
  // =========================

  const totalPages = Math.ceil(
    filteredGiaoDich.length / itemsPerPage
  );

  const paginatedData = filteredGiaoDich.slice(

    (currentPage - 1) * itemsPerPage,

    currentPage * itemsPerPage
  );

  // =========================
  // LOADING
  // =========================

  if (loading) {

    return (

      <div className="flex h-64 items-center justify-center">

        <Loader2
          className="animate-spin text-blue-500"
          size={32}
        />

      </div>
    );
  }

  return (

    <div className="p-4 bg-slate-50 min-h-full text-sm">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-6">

        <div>

          <h1 className="text-xl font-bold text-slate-800">
            Quản lý quỹ
          </h1>

          <p className="text-slate-500 text-xs">
            Theo dõi dòng tiền phòng khám
          </p>

          <p className="text-indigo-500 text-[10px] font-bold mt-1">

            {caLamViec
              ? `Đang mở ca: ${caLamViec.id}`
              : "Chưa có ca làm việc"}

          </p>

        </div>

        <button

          onClick={() => setShowModal(true)}

          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-indigo-700 transition flex items-center gap-2"
        >

          <Plus size={16} />

          Tạo phiếu Thu/Chi

        </button>

      </div>

      {/* MODAL */}

      {showModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="bg-white rounded-xl w-full max-w-sm p-5 shadow-2xl">

            <div className="flex justify-between items-center mb-4">

              <h3 className="font-bold">
                Tạo Phiếu Thu/Chi
              </h3>

              <button onClick={() => setShowModal(false)}>

                <X size={18}/>

              </button>

            </div>

            <form
              onSubmit={handleTaoPhieu}
              className="space-y-3"
            >

              <div>

                <label className="text-[10px] font-bold text-slate-500 uppercase">

                  Loại phiếu

                </label>

                <select

                  className="w-full border rounded-lg p-2 mt-1 text-sm"

                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      loai_phieu: e.target.value
                    })
                  }

                  value={formData.loai_phieu}
                >

                  <option value="thu">
                    Phiếu Thu
                  </option>

                  <option value="chi">
                    Phiếu Chi
                  </option>

                  <option value="chi_ngoai">
                    Chi ngoài
                  </option>

                </select>

              </div>

              <div>

                <label className="text-[10px] font-bold text-slate-500 uppercase">

                  Số tiền

                </label>

                <input

                  type="number"

                  required

                  className="w-full border rounded-lg p-2 mt-1 text-sm"

                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      so_tien: e.target.value
                    })
                  }

                  value={formData.so_tien}
                />

              </div>

              <div>

                <label className="text-[10px] font-bold text-slate-500 uppercase">

                  Lý do

                </label>

                <textarea

                  required

                  rows="3"

                  className="w-full border rounded-lg p-2 mt-1 text-sm"

                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      ly_do: e.target.value
                    })
                  }

                  value={formData.ly_do}
                />

              </div>

              <button

                type="submit"

                className="w-full bg-indigo-600 text-white py-2 rounded-lg font-bold text-sm hover:bg-indigo-700"
              >

                Lưu phiếu

              </button>

            </form>

          </div>

        </div>
      )}

      {/* ERROR */}

      {error && (

        <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-xs flex items-center gap-2">

          <AlertCircle size={16}/>

          {error}

        </div>
      )}

      {/* THỐNG KÊ */}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">

        {[
          {
            label: 'Tổng quỹ',
            val: quy?.so_du_hien_tai || 0,
            color: 'text-blue-600',
            icon: Wallet
          },

          {
            label: 'Tổng thu',
            val: tongThu,
            color: 'text-emerald-600',
            icon: ArrowDownCircle
          },

          {
            label: 'Tổng chi',
            val: tongChi,
            color: 'text-rose-600',
            icon: ArrowUpCircle
          },

          {
            label: 'Giao dịch',
            val: giaoDich.length,
            color: 'text-indigo-600',
            icon: Receipt
          }

        ].map((stat, i) => (

          <div

            key={i}

            className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm"
          >

            <div>

              <p className="text-slate-400 text-[10px] uppercase font-bold">

                {stat.label}

              </p>

              <h2 className={`text-lg font-bold ${stat.color}`}>

                {Number(stat.val).toLocaleString()} đ

              </h2>

            </div>

            <stat.icon
              className={`${stat.color} opacity-50`}
              size={20}
            />

          </div>
        ))}

      </div>

      {/* LỊCH SỬ GIAO DỊCH */}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200">

        <div

          className="p-4 border-b border-slate-100 flex flex-wrap gap-3 items-center justify-between"

        >

          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setIsTableVisible(!isTableVisible)}
          >

            <h2 className="font-bold text-slate-700 flex items-center gap-2 text-sm">

              <CalendarCheck size={16}/>

              Lịch sử giao dịch

            </h2>

            {isTableVisible
              ? <ChevronUp size={18}/>
              : <ChevronDown size={18}/>
            }

          </div>

          <div className="flex items-center gap-2">

            <Search
              size={14}
              className="text-slate-400"
            />

            <input

              type="date"

              value={searchDate}

              onChange={(e) => {

                setSearchDate(e.target.value);

                setCurrentPage(1);
              }}

              className="border rounded-lg px-3 py-2 text-xs"
            />

          </div>

        </div>

        {isTableVisible && (

          <>

            <div className="overflow-x-auto">

              <table className="w-full text-left text-xs">

                <thead className="bg-slate-50 text-slate-400 uppercase">

                  <tr>

                    <th className="px-4 py-3">
                      Loại
                    </th>

                    <th className="px-4 py-3">
                      Số tiền
                    </th>

                    <th className="px-4 py-3">
                      Nội dung
                    </th>

                    <th className="px-4 py-3">
                      Thời gian
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {paginatedData.length > 0 ? (

                    paginatedData.map((item) => (

                      <tr

                        key={item.id}

                        className="border-t border-slate-50 hover:bg-slate-50"
                      >

                        <td className="px-4 py-3 font-medium text-slate-600">

                          {item.loai_phieu || item.loai}

                        </td>

                        <td className="px-4 py-3 font-bold text-slate-700">

                          {Number(item.so_tien).toLocaleString()} đ

                        </td>

                        <td className="px-4 py-3 text-slate-500">

                          {item.ly_do || item.noi_dung}

                        </td>

                        <td className="px-4 py-3 text-slate-400">

                          {item.created_at
                            ? new Date(item.created_at)
                                .toLocaleString()
                            : 'N/A'
                          }

                        </td>

                      </tr>
                    ))

                  ) : (

                    <tr>

                      <td
                        colSpan="4"
                        className="text-center py-8 text-slate-400"
                      >

                        Không có giao dịch

                      </td>

                    </tr>
                  )}

                </tbody>

              </table>

            </div>

            {/* PAGINATION */}

            <div className="flex justify-between items-center p-4 border-t">

              <p className="text-xs text-slate-500">

                Trang {currentPage} / {totalPages || 1}

              </p>

              <div className="flex gap-2">

                <button

                  disabled={currentPage === 1}

                  onClick={() =>
                    setCurrentPage(prev => prev - 1)
                  }

                  className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-slate-50"
                >

                  Trước

                </button>

                <button

                  disabled={
                    currentPage === totalPages ||
                    totalPages === 0
                  }

                  onClick={() =>
                    setCurrentPage(prev => prev + 1)
                  }

                  className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-slate-50"
                >

                  Sau

                </button>

              </div>

            </div>

          </>
        )}

      </div>

      <div className="mt-10"></div>

    </div>
  );
}