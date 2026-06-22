import React, {
  useEffect,
  useState
} from "react";

import {
  Card,
  Statistic,
  Table,
  Select,
  Spin,
  Tabs
} from "antd";

import {
  UserOutlined,
  DollarOutlined,
  MedicineBoxOutlined,
  ToolOutlined,
  BarChartOutlined
} from "@ant-design/icons";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

import {
  getAll
} from "../../services/api";

const { Option } = Select;

const COLORS = [

  "#3b82f6",
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#06b6d4",
];

export default function ThongKe() {

  const currentYear =
    new Date().getFullYear();

  const currentMonth =
    new Date().getMonth() + 1;

  const [thang, setThang] =
    useState(currentMonth);

  const [nam, setNam] =
    useState(currentYear);

  const [loading, setLoading] =
    useState(false);

  const [tongQuan, setTongQuan] =
    useState({});

  const [doanhThu, setDoanhThu] =
    useState([]);

  const [benhNhan, setBenhNhan] =
    useState([]);

  const [thuocBan, setThuocBan] =
    useState([]);

  const [vatTu, setVatTu] =
    useState([]);
  const [trangThaiTiepDon, setTrangThaiTiepDon] =
    useState([]);

  const [loaiTiepDon, setLoaiTiepDon] =
    useState([]);
  // ====================================
  // FETCH DATA
  // ====================================

  const fetchData = async () => {

    try {

      setLoading(true);

const [
  tongQuanRes,
  doanhThuRes,
  benhNhanRes,
  thuocBanRes,
  vatTuRes,
  trangThaiRes,
  loaiRes
] = await Promise.all([
  getAll(`thong-ke/tong-quan?thang=${thang}&nam=${nam}`),
  getAll(`thong-ke/doanh-thu?nam=${nam}`),
  getAll(`thong-ke/benh-nhan?nam=${nam}`),
  getAll(`thong-ke/thuoc-ban?thang=${thang}&nam=${nam}`),
  getAll(`thong-ke/vat-tu?thang=${thang}&nam=${nam}`),
  getAll(
  `tiep-don/thong-ke-trang-thai?thang=${thang}&nam=${nam}`
),

getAll(
  `tiep-don/thong-ke-loai?thang=${thang}&nam=${nam}`
),
]);
console.log("Trang thai", trangThaiRes);
console.log("Loai", loaiRes);
      setTongQuan(tongQuanRes);

      setDoanhThu(doanhThuRes);

      setBenhNhan(benhNhanRes);

      setThuocBan(thuocBanRes);

      setVatTu(vatTuRes);
   
    setTrangThaiTiepDon(
      trangThaiRes
    );

    setLoaiTiepDon(
      loaiRes
    );
    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchData();

  }, [thang, nam]);

  // ====================================
  // TABLE
  // ====================================

  const thuocColumns = [
    {
      title: "Tên thuốc",
      dataIndex: "ten_thuoc",
    },
    {
      title: "Số lượng bán",
      dataIndex: "tong_ban",
    },
  ];

  const vatTuColumns = [
    {
      title: "Tên vật tư",
      dataIndex: "ten_vat_tu",
    },
    {
      title: "Số lượng dùng",
      dataIndex: "tong_su_dung",
    },
  ];

  // ====================================
  // TAB ITEMS
  // ====================================

  const items = [

    // ====================================
    // TỔNG QUAN
    // ====================================

    {
      key: "1",
      label: "Tổng quan",
      children: (

        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">

            <Card
              className="
                rounded-3xl
                shadow-lg
                border-0
                bg-gradient-to-r
                from-blue-500
                to-cyan-400
                text-white
              "
            >

              <Statistic
                title="Tổng bệnh nhân"
                value={tongQuan.tong_benh_nhan}
                prefix={<UserOutlined />}
                valueStyle={{
                  color: "white"
                }}
              />

            </Card>

            <Card
              className="
                rounded-3xl
                shadow-lg
                border-0
                bg-gradient-to-r
                from-emerald-500
                to-green-400
                text-white
              "
            >

              <Statistic
                title="Doanh thu"
                value={tongQuan.tong_doanh_thu}
                suffix="đ"
                prefix={<DollarOutlined />}
                valueStyle={{
                  color: "white"
                }}
              />

            </Card>

            <Card
              className="
                rounded-3xl
                shadow-lg
                border-0
                bg-gradient-to-r
                from-violet-500
                to-fuchsia-400
                text-white
              "
            >

              <Statistic
                title="Thuốc bán"
                value={tongQuan.tong_thuoc_ban}
                prefix={<MedicineBoxOutlined />}
                valueStyle={{
                  color: "white"
                }}
              />

            </Card>

            <Card
              className="
                rounded-3xl
                shadow-lg
                border-0
                bg-gradient-to-r
                from-orange-500
                to-yellow-400
                text-white
              "
            >

              <Statistic
                title="Vật tư tiêu hao"
                value={tongQuan.tong_vat_tu}
                prefix={<ToolOutlined />}
                valueStyle={{
                  color: "white"
                }}
              />

            </Card>

          </div>
        </>
      )
    },

    // ====================================
    // DOANH THU
    // ====================================

    {
      key: "2",
      label: "Doanh thu",
      children: (

        <Card
          title="Biểu đồ doanh thu"
          className="
            rounded-3xl
            shadow-lg
            border-0
          "
        >

          <ResponsiveContainer
            width="100%"
            height={400}
          >

            <BarChart data={doanhThu}>

              <XAxis dataKey="thang" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="doanh_thu"
                radius={[10, 10, 0, 0]}
                fill="#3b82f6"
              />

            </BarChart>

          </ResponsiveContainer>

        </Card>
      )
    },

    // ====================================
    // BỆNH NHÂN
    // ====================================

    {
      key: "3",
      label: "Bệnh nhân",
      children: (

<Card title="Thống kê tiếp đón">

  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

    {/* Trạng thái */}

    <ResponsiveContainer
      width="100%"
      height={350}
    >
      <PieChart>

        <Pie
          data={trangThaiTiepDon}
          dataKey="value"
          nameKey="name"
          outerRadius={110}
          label
        >
          {
            trangThaiTiepDon.map(
              (_, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[
                      index %
                      COLORS.length
                    ]
                  }
                />
              )
            )
          }
        </Pie>

        <Tooltip />
        <Legend />

      </PieChart>
    </ResponsiveContainer>

    {/* Loại tiếp đón */}

    <ResponsiveContainer
      width="100%"
      height={350}
    >
      <PieChart>

        <Pie
          data={loaiTiepDon}
          dataKey="value"
          nameKey="name"
          outerRadius={110}
          label
        >
          {
            loaiTiepDon.map(
              (_, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[
                      index %
                      COLORS.length
                    ]
                  }
                />
              )
            )
          }
        </Pie>

        <Tooltip />
        <Legend />

      </PieChart>
    </ResponsiveContainer>

  </div>

</Card>
      )
    },

    // ====================================
    // THUỐC
    // ====================================

    {
      key: "4",
      label: "Thuốc bán",
      children: (

        <Card
          title="Danh sách thuốc bán"
          className="
            rounded-3xl
            shadow-lg
            border-0
          "
        >

          <Table
            rowKey="id"
            columns={thuocColumns}
            dataSource={thuocBan}
          />

        </Card>
      )
    },

    // ====================================
    // VẬT TƯ
    // ====================================

    {
      key: "5",
      label: "Vật tư",
      children: (

        <Card
          title="Vật tư sử dụng"
          className="
            rounded-3xl
            shadow-lg
            border-0
          "
        >

          <Table
            rowKey="id"
            columns={vatTuColumns}
            dataSource={vatTu}
          />

        </Card>
      )
    },

    // ====================================
    // PIE CHART
    // ====================================

    {
      key: "6",
      label: "Tỷ lệ thuốc",

      children: (

        <Card
          title="Tỷ lệ thuốc bán"
          className="
            rounded-3xl
            shadow-lg
            border-0
          "
        >

          <ResponsiveContainer
            width="100%"
            height={400}
          >

            <PieChart>

              <Pie

                data={thuocBan}

                dataKey="tong_ban"

                nameKey="ten_thuoc"

                outerRadius={140}

                label
              >

                {
                  thuocBan.map(
                    (_, index) => (

                      <Cell
                        key={index}
                        fill={
                          COLORS[
                            index % COLORS.length
                          ]
                        }
                      />
                    )
                  )
                }

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </Card>
      )
    }

  ];

  // ====================================
  // UI
  // ====================================

  return (

    <div className="p-6 bg-slate-100 min-h-screen">

      {/* HEADER */}

      <div className="flex flex-wrap items-center gap-4 mb-6">

        <div className="text-3xl font-bold text-slate-700 flex items-center gap-3">

          <BarChartOutlined />

          <span>
            Dashboard thống kê
          </span>

        </div>

        <div className="ml-auto flex gap-3">

          <Select
            value={thang}
            onChange={setThang}
            className="w-32"
          >

            {
              Array.from({ length: 12 }).map((_, i) => (

                <Option
                  key={i + 1}
                  value={i + 1}
                >
                  Tháng {i + 1}
                </Option>

              ))
            }

          </Select>

          <Select
            value={nam}
            onChange={setNam}
            className="w-32"
          >

            {
              [2024, 2025, 2026, 2027].map((y) => (

                <Option
                  key={y}
                  value={y}
                >
                  {y}
                </Option>

              ))
            }

          </Select>

        </div>

      </div>

      {
        loading
          ? (
            <div className="flex justify-center py-20">

              <Spin size="large" />

            </div>
          )
          : (

            <Tabs
              defaultActiveKey="1"
              items={items}
            />

          )
      }

    </div>
  );
}