import {
  Card,
  Form,
  Select,
  DatePicker,
  TimePicker,
  Input,
  Radio,
  Button,
  message,
  Typography,
  Row,
  Col
} from "antd";
import { useEffect, useState } from "react";
import { getAll, create } from "../../services/api";
import Footer from "../../components/Layout/FooterBenhNhan";
import Navbar from "../../components/Layout/NavbarBenhNhan";
import dayjs from "dayjs";
const { TextArea } = Input;

export default function DatLich() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [services, setServices] = useState([]);
  const [LichDaDat , setLichDaDat] = useState([]);
  const [tongTien, setTongTien] = useState(0);
  const bacSiId = Form.useWatch("bacSiId", form);
  const dichVuId = Form.useWatch("dichVuId", form);
  const ngayHen = Form.useWatch("ngayHen", form);
  const gioHen = Form.useWatch("gioHen", form);
  const selectedDoctor = doctors.find(
  (x) => x.id === bacSiId
);
  useEffect(() => {
    loadData();loadLichDaDat();
  }, [bacSiId, ngayHen]);
  const generateTimeSlots = () => {
  const slots = [];

  // Ca sáng: 07:30 -> 12:30
  let current = dayjs("07:30", "HH:mm");
  const endMorning = dayjs("12:30", "HH:mm");

  while (
    current.isBefore(endMorning) ||
    current.isSame(endMorning)
  ) {
    slots.push(current.format("HH:mm"));
    current = current.add(15, "minute");
  }
 
  // Ca chiều: 13:30 -> 19:00
  current = dayjs("13:30", "HH:mm");
  const endAfternoon = dayjs("19:00", "HH:mm");

  while (
    current.isBefore(endAfternoon) ||
    current.isSame(endAfternoon)
  ) {
    slots.push(current.format("HH:mm"));
    current = current.add(15, "minute");
  }

  return slots;
};
const timeSlots = generateTimeSlots();
const gioDaDat = Array.isArray(LichDaDat)
  ? LichDaDat.map(item => item.gio_hen.substring(0, 5))
  : [];
const gioConTrong = timeSlots.filter(
  time => !gioDaDat.includes(time)
);
  const loadLichDaDat = async () => {
    if(!bacSiId || !ngayHen) {
      setLichDaDat([]);
      return;
    }
    try{
     const res = await getAll(
  `lich-dat-da-co-san?bac_si_id=${bacSiId}&ngay_hen=${ngayHen.format("YYYY-MM-DD")}`);
    setLichDaDat(res.data || []);
    console.log(res);
    }
    catch (error) {
    console.log(error);
    message.error("Không tải được dữ liệu lịch đã đặt");
}
    }
  const loadData = async () => {
    try {
      const [bacSi, khamTongQuat ,thamMy] = await Promise.all([
        getAll("public/bac-si"),
        getAll("dich-vu/kham-tong-quat"),
        getAll("dich-vu/tham-my"),
      ]);
      setDoctors(bacSi || []);
      setServices([
        ...(khamTongQuat || []),
        ...(thamMy || [])
      ]);
    } catch {
      message.error("Không tải được dữ liệu");
    }
  };

  const handleServiceChange = (id) => {
    const service = services.find((x) => x.id === id);
    setTongTien(Number(service?.gia || 0));
  };

  const onFinish = async (values) => {
    // 1. Lấy và bóc tách ID từ localStorage
    const userDataString = localStorage.getItem("user");
    let userId = null;
    
    if (userDataString) {
      try {
        const userData = JSON.parse(userDataString);
        userId = userData.id;
      } catch (e) {
        console.error("Lỗi đọc user:", e);
      }
    }

    if (!userId) {
      message.error("Vui lòng đăng nhập để đặt lịch!");
      return;
    }

    // 2. Tìm tên bác sĩ từ danh sách dựa trên ID đã chọn trong Select
    const bacSiSelected = doctors.find(item => item.id === values.bacSiId);
    const tenBacSi = bacSiSelected ? bacSiSelected.hoTen : "Không xác định";

    setLoading(true);
    
    // 3. Payload gửi đi: Gửi tên bác sĩ thay vì ID
    const payload = {
      benh_nhan_id: userId,
      bac_si_id: values.bacSiId, // Bỏ chú thích dòng này nếu Backend bắt buộc cần ID
      dich_vu_id: values.dichVuId,
      ngay_hen: values.ngayHen.format("YYYY-MM-DD"),
      gio_hen: values.gioHen.format("HH:mm:ss"),
      ghi_chu: values.ghiChu || "",
      hinh_thuc_thanh_toan: values.hinhThucThanhToan,
      trang_thai_thanh_toan: values.hinhThucThanhToan === "offline" ? "cho_thanh_toan" : "da_thanh_toan",
      so_tien: tongTien
    };

    try {
      console.log("Dữ liệu gửi lên server:", payload);
      const res = await create("dat-lich", payload);
      
      if (res?.success) {
        message.success("Đặt lịch thành công");
        form.resetFields();
        setTongTien(0);
      } else {
        message.error(res?.message || "Đặt lịch thất bại");
      }
    } catch (error) {
  console.log(error);
message.error({
  content: (
    <div
      style={{
        fontSize: 20,
        fontWeight: "bold",
        width: 450,
      }}
    >
      {error.message}
    </div>
  ),
  duration: 8,
});
    } finally {
      setLoading(false);
    }
  };
return (
<> <Navbar />

<div
  style={{
    background: "#f5f7fa",
    minHeight: "100vh",
    padding: "30px 0",
  }}
>
  <div
    style={{
      maxWidth: 1200,
      margin: "0 auto",
      padding: "0 20px",
    }}
  >
    <Row gutter={24}>
      {/* FORM BÊN TRÁI */}
      <Col xs={24} lg={16}>
        <Card title="Thông tin đặt khám">
          <Form
            layout="vertical"
            form={form}
            onFinish={onFinish}
          >
            <Form.Item
              label="Bác sĩ"
              name="bacSiId"
              rules={[{ required: true ,message: "Vui lòng chọn bác sĩ"}]}
            >
              <Select
                placeholder="Chọn bác sĩ"
                options={doctors.map((item) => ({
                  value: item.id,
                  label: item.ho_ten,
                }))}
              />
            </Form.Item>

            <Form.Item
              label="Dịch vụ"
              name="dichVuId"
              rules={[{ required: true ,message: "Vui lòng chọn dịch vụ khám"}]}
            >
              <Select
                placeholder="Chọn dịch vụ"
                onChange={handleServiceChange}
                options={services.map((item) => ({
                  value: item.id,
                  label: item.ten_dich_vu,
                }))}
              />
            </Form.Item>

            <Form.Item
              label="Hình thức thanh toán"
              name="hinhThucThanhToan"
              initialValue="vi"
            >
              <Radio.Group>
                <Radio value="vi">
                  Thanh toán ví
                </Radio>

                <Radio value="offline">
                  Thanh toán trực tiếp
                </Radio>
              </Radio.Group>
            </Form.Item>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  label="Ngày khám"
                  name="ngayHen"
                  rules={[{ required: true , message: "Ngày khám không đc để trống"}]}
                >
                  <DatePicker
                    style={{ width: "100%" }}
                    disabledDate={((current) =>
                    current && current < dayjs().startOf("day"))}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                      label="Giờ khám"
                      name="gioHen"
                      rules={[
                        { required: true, message: "Vui lòng chọn giờ khám" },
                        {
                          validator: (_, value) => {
                            if (!value) return Promise.resolve();

                            const minutes =
                              value.hour() * 60 + value.minute();

                            const sang =
                              minutes >= 450 && minutes <= 750; // 7:30 -> 12:30

                            const chieu =
                              minutes >= 810 && minutes <= 1140; // 13:30 -> 19:00

                            if (!sang && !chieu) {
                              return Promise.reject(
                                new Error(
                                  "Chỉ được đặt từ 07:30-12:30 hoặc 13:30-19:00"
                                )
                              );
                            }

                            return Promise.resolve();
                          },
                        },
                      ]}
                    >
                      <Select
                              placeholder="Chọn giờ khám"
                              options={gioConTrong.map(time => ({
                                value: time,
                                label: time,
                              }))}
                            />
                    </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label="Ghi chú"
              name="ghiChu"
            >
              <TextArea rows={4} />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              size="large"
            >
              Xác nhận đặt lịch
            </Button>
          </Form>
        </Card>
      </Col>

   {/* TÓM TẮT BÊN PHẢI */}

<Col xs={24} lg={8}>
  <Card title="Thông tin lịch hẹn">
{selectedDoctor ? (
  <>
    <div
      style={{
        textAlign: "center",
        marginBottom: 20,
      }}
    >
      <img
        src={
          selectedDoctor?.avatar
        }
        alt={selectedDoctor?.ho_ten}
        style={{
          width: 120,
          height: 120,
          borderRadius: "50%",
          objectFit: "cover"
        }}
      />

      <h3
        style={{
          marginTop: 15,
          color: "#1677ff",
        }}
      >
        {selectedDoctor.ho_ten}
      </h3>

      <p>
        {selectedDoctor.chuyen_khoa || "Bác sĩ"}
      </p>
    </div>

    <div style={{ marginBottom: 10 }}>
      <strong>Số điện thoại:</strong>
      <br />
      {selectedDoctor.so_dien_thoai || "---"}
    </div>

    <div style={{ marginBottom: 10 }}>
      <strong>Đại học:</strong>
      <br />
      {selectedDoctor.dai_hoc || "---"}
    </div>

    <hr />
  </>
) : (
  <div
    style={{
      textAlign: "center",
      color: "#999",
      marginBottom: 20,
    }}
  >
    Chọn bác sĩ để xem thông tin
  </div>
)}

<div style={{ marginBottom: 12 }}>
  <strong>Dịch vụ:</strong>
  <br />
  {services.find(x => x.id === dichVuId)?.ten_dich_vu || "---"}
</div>

<div style={{ marginBottom: 12 }}>
  <strong>Ngày khám:</strong>
  <br />
  {ngayHen?.format("DD/MM/YYYY") || "---"}
</div>

<div style={{ marginBottom: 12 }}>
  <strong>Giờ khám:</strong>
  <br />
  {gioHen?.format("HH:mm") || "---"}
</div>

<hr />

<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    fontSize: 18,
    fontWeight: 700,
  }}
>
  <span>Tổng tiền</span>

  <span style={{ color: "#1677ff" }}>
    {tongTien.toLocaleString()} đ
  </span>
</div>

  </Card>
</Col>

    </Row>
  </div>
</div>

<Footer />

</>
);
}