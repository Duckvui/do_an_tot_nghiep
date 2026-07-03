import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  Button,
  Card,
  Col,
  Progress,
  Row,
  Select,
  Space,
  Spin,
  Statistic,
  Table,
  Tag,
  Typography,
} from "antd";
import {
  ArrowUpOutlined,
  DollarOutlined,
  MedicineBoxOutlined,
  ReloadOutlined,
  TeamOutlined,
  ToolOutlined,
} from "@ant-design/icons";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getAll } from "../../services/api";

const { Title, Text } = Typography;

const COLORS = {
  primary: "#2563eb",
  cyan: "#06b6d4",
  emerald: "#10b981",
  amber: "#f59e0b",
  violet: "#8b5cf6",
  rose: "#f43f5e",
};

const CURRENT_YEAR = new Date().getFullYear();
const CURRENT_MONTH = new Date().getMonth() + 1;

const FALLBACK = {
  overview: {
    tongDoanhThu: 0,
    tongBenhNhan: 0,
    tongThuocBan: 0,
    tongVatTu: 0,
  },
  revenue: Array.from({ length: 12 }, (_, index) => ({
    thang: `T${index + 1}`,
    doanhThu: 0,
  })),
  patients: Array.from({ length: 12 }, (_, index) => ({
    thang: `T${index + 1}`,
    soLuong: 0,
  })),
  medicines: [],
  supplies: [],
  statuses: [
    { name: "Đã khám", value: 0 },
    { name: "Đang chờ", value: 0 },
    { name: "Đang khám", value: 0 },
    { name: "Đã hủy", value: 0 },
  ],
  receptionTypes: [
    { name: "Đặt lịch", value: 0 },
    { name: "Vãng lai", value: 0 },
  ],
};

const styles = {
  page: {
    minHeight: "100%",
    padding: 24,
    background:
      "radial-gradient(circle at top right, rgba(37,99,235,.10), transparent 28%), #f5f7fb",
  },
  hero: {
    marginBottom: 20,
    padding: "24px 26px",
    overflow: "hidden",
    border: "none",
    borderRadius: 20,
    color: "#fff",
    background:
      "linear-gradient(120deg, #0f172a 0%, #1d4ed8 68%, #0891b2 100%)",
    boxShadow: "0 18px 40px rgba(15, 23, 42, .14)",
  },
  card: {
    height: "100%",
    border: "1px solid #eef2f7",
    borderRadius: 16,
    boxShadow: "0 8px 24px rgba(15, 23, 42, .055)",
  },
};

const formatNumber = (value = 0) =>
  new Intl.NumberFormat("vi-VN").format(Number(value) || 0);

const formatCurrency = (value = 0, compact = false) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const getData = (value) => value?.data ?? value;

const cleanLabel = (value) => {
  if (!value) return "Chưa cập nhật";

  const text = String(value).trim();

  const map = {
    dat_lich: "Đặt lịch",
    datlich: "Đặt lịch",
    "đặt lịch": "Đặt lịch",
    vang_lai: "Vãng lai",
    vanglai: "Vãng lai",
    "vãng lai": "Vãng lai",
    da_kham: "Đã khám",
    dakham: "Đã khám",
    "đã khám": "Đã khám",
    dang_cho: "Đang chờ",
    dangcho: "Đang chờ",
    "đang chờ": "Đang chờ",
    dang_kham: "Đang khám",
    dangkham: "Đang khám",
    "đang khám": "Đang khám",
    da_huy: "Đã hủy",
    dahuy: "Đã hủy",
    "đã hủy": "Đã hủy",
  };

  const key = text.toLowerCase().replaceAll("-", "_").replaceAll(" ", "_");

  return map[key] || map[text.toLowerCase()] || text;
};

const fillMonthlyData = (items, valueKey) => {
  const months = Array.from({ length: 12 }, (_, index) => ({
    thang: `T${index + 1}`,
    [valueKey]: 0,
  }));

  items.forEach((item) => {
    const monthIndex = Number(item.thang) - 1;

    if (monthIndex >= 0 && monthIndex < 12) {
      months[monthIndex][valueKey] = Number(item[valueKey]) || 0;
    }
  });

  return months;
};

const normalizeOverview = (value) => {
  const item = getData(value) ?? {};

  return {
    tongDoanhThu: Number(item.tongDoanhThu ?? item.tong_doanh_thu ?? 0),
    tongBenhNhan: Number(item.tongBenhNhan ?? item.tong_benh_nhan ?? 0),
    tongThuocBan: Number(item.tongThuocBan ?? item.tong_thuoc_ban ?? 0),
    tongVatTu: Number(item.tongVatTu ?? item.tong_vat_tu ?? 0),
  };
};

const normalizeRevenue = (value) => {
  const result = getData(value);

  if (!Array.isArray(result)) return FALLBACK.revenue;

  const mapped = result.map((item) => ({
    thang: item.thang,
    doanhThu: Number(item.doanhThu ?? item.doanh_thu ?? 0),
  }));

  return fillMonthlyData(mapped, "doanhThu");
};

const normalizePatients = (value) => {
  const result = getData(value);

  if (!Array.isArray(result)) return FALLBACK.patients;

  const mapped = result.map((item) => ({
    thang: item.thang,
    soLuong: Number(item.soLuong ?? item.tong_benh_nhan ?? 0),
  }));

  return fillMonthlyData(mapped, "soLuong");
};

const normalizeMedicines = (value) => {
  const result = getData(value);

  if (!Array.isArray(result)) return [];

  return result.map((item) => ({
    id: item.id,
    tenThuoc: item.tenThuoc ?? item.ten_thuoc ?? "Chưa cập nhật",
    soLuong: Number(item.soLuong ?? item.tong_ban ?? 0),
    doanhThu: Number(item.doanhThu ?? item.doanh_thu ?? 0),
  }));
};

const normalizeSupplies = (value) => {
  const result = getData(value);

  if (!Array.isArray(result)) return [];

  return result.map((item) => ({
    id: item.id,
    tenVatTu: item.tenVatTu ?? item.ten_vat_tu ?? "Chưa cập nhật",
    soLuong: Number(item.soLuong ?? item.tong_su_dung ?? 0),
  }));
};

const normalizePieData = (value, fallback, nameKeys = [], valueKeys = []) => {
  const result = getData(value);

  if (!Array.isArray(result) || !result.length) return fallback;

  return result.map((item, index) => {
    const nameKey = nameKeys.find((key) => item[key] !== undefined);
    const valueKey = valueKeys.find((key) => item[key] !== undefined);

    return {
      name: cleanLabel(
        item.name ?? item.label ?? item[nameKey] ?? `Mục ${index + 1}`
      ),
      value: Number(
        item.value ??
          item.so_luong ??
          item.soLuong ??
          item.tong ??
          item.total ??
          item[valueKey] ??
          0
      ),
    };
  });
};

function MetricCard({ title, value, icon, color, suffix, currency, note }) {
  return (
    <Card style={styles.card} bodyStyle={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <div>
          <Text style={{ color: "#64748b", fontSize: 13, fontWeight: 600 }}>
            {title}
          </Text>

          <Statistic
            value={value}
            formatter={(number) =>
              currency ? formatCurrency(number, true) : formatNumber(number)
            }
            suffix={suffix}
            valueStyle={{
              marginTop: 7,
              color: "#0f172a",
              fontSize: 27,
              fontWeight: 750,
            }}
          />
        </div>

        <div
          style={{
            width: 46,
            height: 46,
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
            color,
            fontSize: 21,
            borderRadius: 14,
            background: `${color}16`,
          }}
        >
          {icon}
        </div>
      </div>

      <div style={{ marginTop: 12, color: "#64748b", fontSize: 12 }}>
        <ArrowUpOutlined style={{ marginRight: 5, color: COLORS.emerald }} />
        {note}
      </div>
    </Card>
  );
}

function ChartCard({ title, subtitle, extra, children }) {
  return (
    <Card
      style={styles.card}
      bodyStyle={{ padding: 20 }}
      title={
        <div>
          <div style={{ color: "#172033", fontWeight: 700 }}>{title}</div>
          <div
            style={{
              marginTop: 2,
              color: "#94a3b8",
              fontSize: 12,
              fontWeight: 400,
            }}
          >
            {subtitle}
          </div>
        </div>
      }
      extra={extra}
    >
      {children}
    </Card>
  );
}

export default function ThongKe() {
  const [year, setYear] = useState(CURRENT_YEAR);
  const [month, setMonth] = useState(CURRENT_MONTH);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  const [data, setData] = useState(FALLBACK);

  const loadDashboard = useCallback(async () => {
    setLoading(true);

    const query = `?thang=${month}&nam=${year}`;

    const requests = [
      getAll(`thong-ke/tong-quan${query}`),
      getAll(`thong-ke/doanh-thu?nam=${year}`),
      getAll(`thong-ke/benh-nhan?nam=${year}`),
      getAll(`thong-ke/thuoc-ban${query}`),
      getAll(`thong-ke/vat-tu${query}`),
      getAll(`tiep-don/thong-ke-trang-thai${query}`),
      getAll(`tiep-don/thong-ke-loai${query}`),
    ];
    
    const results = await Promise.allSettled(requests);
    console.log(results);
    const values = results.map((item) =>
      item.status === "fulfilled" ? item.value : null
    );

    const failed = results.some((item) => item.status === "rejected");

    setUsingFallback(failed);

    setData({
      overview: normalizeOverview(values[0]),
      revenue: normalizeRevenue(values[1]),
      patients: normalizePatients(values[2]),
      medicines: normalizeMedicines(values[3]),
      supplies: normalizeSupplies(values[4]),
      statuses: normalizePieData(
        values[5],
        FALLBACK.statuses,
        ["trang_thai", "trangThai", "ten_trang_thai", "tenTrangThai", "status"],
        ["so_luong", "soLuong", "tong", "total", "value"]
      ),
      receptionTypes: normalizePieData(
        values[6],
        FALLBACK.receptionTypes,
        [
          "loai",
          "loai_kham",
          "loaiKham",
          "loai_tiep_don",
          "loaiTiepDon",
          "hinh_thuc",
          "hinhThuc",
        ],
        ["so_luong", "soLuong", "tong", "total", "value"]
      ),
    });

    setLoading(false);
  }, [month, year]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const medicines = useMemo(
    () =>
      data.medicines.map((item, index) => ({
        ...item,
        key: item.id || index,
        tenThuoc: item.tenThuoc || "Chưa cập nhật",
        soLuong: item.soLuong ?? 0,
        doanhThu: item.doanhThu ?? 0,
      })),
    [data.medicines]
  );

  const medicineColumns = [
    {
      title: "#",
      width: 58,
      render: (_, __, index) => (
        <Tag
          color={index < 3 ? "blue" : "default"}
          style={{ minWidth: 28, textAlign: "center", borderRadius: 7 }}
        >
          {index + 1}
        </Tag>
      ),
    },
    {
      title: "Tên thuốc",
      dataIndex: "tenThuoc",
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: "Đã bán",
      dataIndex: "soLuong",
      align: "right",
      render: (value) => formatNumber(value),
    },
    {
      title: "Doanh thu",
      dataIndex: "doanhThu",
      align: "right",
      render: (value) => (
        <Text style={{ color: COLORS.emerald, fontWeight: 650 }}>
          {formatCurrency(value)}
        </Text>
      ),
    },
  ];

  const supplyMax = Math.max(
    ...data.supplies.map((item) => Number(item.soLuong ?? 0)),
    1
  );

  return (
    <div style={styles.page}>
      <Card style={styles.hero} bodyStyle={{ padding: 0 }}>
        <Row align="middle" justify="space-between" gutter={[20, 20]}>
          <Col>
            <div style={{ color: "#bfdbfe", fontSize: 13, fontWeight: 600 }}>
              TRUNG TÂM ĐIỀU HÀNH
            </div>

            <Title level={2} style={{ margin: "5px 0 7px", color: "#fff" }}>
              Tổng quan hoạt động
            </Title>

            <Text style={{ color: "#dbeafe" }}>
              Theo dõi doanh thu, bệnh nhân, thuốc và vật tư trên một màn hình.
            </Text>
          </Col>

          <Col>
            <Space wrap>
              <Select
                value={month}
                onChange={setMonth}
                style={{ width: 112 }}
                options={Array.from({ length: 12 }, (_, index) => ({
                  value: index + 1,
                  label: `Tháng ${index + 1}`,
                }))}
              />

              <Select
                value={year}
                onChange={setYear}
                style={{ width: 100 }}
                options={Array.from({ length: 6 }, (_, index) => {
                  const value = CURRENT_YEAR - index;
                  return { value, label: value };
                })}
              />

              <Button
                icon={<ReloadOutlined />}
                onClick={loadDashboard}
                loading={loading}
              >
                Làm mới
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {usingFallback && (
        <Alert
          showIcon
          closable
          type="warning"
          style={{ marginBottom: 18, borderRadius: 12 }}
          message="Một số dữ liệu API chưa tải được. Các phần lỗi sẽ tạm hiển thị dữ liệu mặc định."
        />
      )}

      <Spin spinning={loading} tip="Đang tải báo cáo...">
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} xl={6}>
            <MetricCard
              title="Tổng doanh thu"
              value={data.overview.tongDoanhThu}
              currency
              icon={<DollarOutlined />}
              color={COLORS.emerald}
              note="Cập nhật theo kỳ đã chọn"
            />
          </Col>

          <Col xs={24} sm={12} xl={6}>
            <MetricCard
              title="Tổng bệnh nhân"
              value={data.overview.tongBenhNhan}
              suffix="lượt"
              icon={<TeamOutlined />}
              color={COLORS.primary}
              note="Lượt khám bệnh trong kỳ"
            />
          </Col>

          <Col xs={24} sm={12} xl={6}>
            <MetricCard
              title="Thuốc đã bán"
              value={data.overview.tongThuocBan}
              suffix="đơn vị"
              icon={<MedicineBoxOutlined />}
              color={COLORS.violet}
              note="Tổng số lượng xuất bán"
            />
          </Col>

          <Col xs={24} sm={12} xl={6}>
            <MetricCard
              title="Vật tư sử dụng"
              value={data.overview.tongVatTu}
              suffix="đơn vị"
              icon={<ToolOutlined />}
              color={COLORS.amber}
              note="Theo hoạt động chuyên môn"
            />
          </Col>

          <Col xs={24} xl={16}>
            <ChartCard
              title="Xu hướng doanh thu"
              subtitle={`Doanh thu theo tháng trong năm ${year}`}
              extra={<Tag color="blue">Năm {year}</Tag>}
            >
              <ResponsiveContainer width="100%" height={315}>
                <AreaChart
                  data={data.revenue}
                  margin={{ top: 15, right: 12, left: 4 }}
                >
                  <defs>
                    <linearGradient
                      id="revenueGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor={COLORS.primary}
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor={COLORS.primary}
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    stroke="#e8edf5"
                    strokeDasharray="4 4"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="thang"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b" }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b" }}
                    tickFormatter={(value) => formatCurrency(value, true)}
                  />
                  <Tooltip
                    formatter={(value) => [formatCurrency(value), "Doanh thu"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="doanhThu"
                    stroke={COLORS.primary}
                    strokeWidth={3}
                    fill="url(#revenueGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </Col>

          <Col xs={24} xl={8}>
            <ChartCard
              title="Trạng thái tiếp đón"
              subtitle={`Phân bổ trong tháng ${month}`}
            >
              <ResponsiveContainer width="100%" height={315}>
                <PieChart>
                  <Pie
                    data={data.statuses}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={62}
                    outerRadius={93}
                    paddingAngle={4}
                  >
                    {data.statuses.map((_, index) => (
                      <Cell
                        key={index}
                        fill={
                          [
                            COLORS.primary,
                            COLORS.cyan,
                            COLORS.emerald,
                            COLORS.rose,
                          ][index % 4]
                        }
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [
                      `${formatNumber(value)} lượt`,
                      "Số lượng",
                    ]}
                  />
                  <Legend iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
          </Col>

          <Col xs={24} xl={14}>
            <ChartCard
              title="Lượt bệnh nhân"
              subtitle={`Biến động lượng bệnh nhân năm ${year}`}
            >
              <ResponsiveContainer width="100%" height={285}>
                <BarChart
                  data={data.patients}
                  margin={{ top: 12, right: 10, left: 0 }}
                >
                  <CartesianGrid
                    stroke="#e8edf5"
                    strokeDasharray="4 4"
                    vertical={false}
                  />
                  <XAxis dataKey="thang" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip
                    formatter={(value) => [
                      `${formatNumber(value)} lượt`,
                      "Bệnh nhân",
                    ]}
                  />
                  <Bar
                    dataKey="soLuong"
                    fill={COLORS.cyan}
                    radius={[7, 7, 0, 0]}
                    maxBarSize={42}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Col>

          <Col xs={24} xl={10}>
            <ChartCard
              title="Loại khám"
              subtitle="Tỷ lệ đặt lịch và vãng lai"
            >
              <ResponsiveContainer width="100%" height={285}>
                <PieChart>
                  <Pie
                    data={data.receptionTypes}
                    dataKey="value"
                    nameKey="name"
                    cx="45%"
                    outerRadius={92}
                    label={({ percent }) => `${Math.round(percent * 100)}%`}
                  >
                    {data.receptionTypes.map((_, index) => (
                      <Cell
                        key={index}
                        fill={
                          [COLORS.violet, COLORS.primary, COLORS.amber][
                            index % 3
                          ]
                        }
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [
                      `${formatNumber(value)} lượt`,
                      "Số lượng",
                    ]}
                  />
                  <Legend layout="vertical" verticalAlign="middle" align="right" />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
          </Col>

          <Col xs={24} xl={15}>
            <ChartCard
              title="Thuốc bán chạy"
              subtitle={`Top sản phẩm trong tháng ${month}`}
            >
              <Table
                rowKey="key"
                columns={medicineColumns}
                dataSource={medicines.slice(0, 6)}
                pagination={false}
                size="middle"
                scroll={{ x: 600 }}
                locale={{ emptyText: "Chưa có dữ liệu thuốc trong kỳ này" }}
              />
            </ChartCard>
          </Col>

          <Col xs={24} xl={9}>
            <ChartCard
              title="Vật tư sử dụng nhiều"
              subtitle={`Mức sử dụng trong tháng ${month}`}
            >
              {data.supplies.length === 0 ? (
                <div
                  style={{
                    minHeight: 180,
                    display: "grid",
                    placeItems: "center",
                    color: "#94a3b8",
                  }}
                >
                  Chưa có dữ liệu vật tư trong kỳ này
                </div>
              ) : (
                <Space direction="vertical" size={18} style={{ width: "100%" }}>
                  {data.supplies.slice(0, 6).map((item, index) => {
                    const name = item.tenVatTu || "Chưa cập nhật";
                    const value = Number(item.soLuong ?? 0);

                    return (
                      <div key={item.id || index}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: 7,
                          }}
                        >
                          <Text style={{ color: "#334155" }}>{name}</Text>
                          <Text strong>{formatNumber(value)}</Text>
                        </div>

                        <Progress
                          percent={Math.round((value / supplyMax) * 100)}
                          showInfo={false}
                          strokeColor={index % 2 ? COLORS.cyan : COLORS.primary}
                          trailColor="#eef2f7"
                        />
                      </div>
                    );
                  })}
                </Space>
              )}
            </ChartCard>
          </Col>
        </Row>
      </Spin>
    </div>
  );
}