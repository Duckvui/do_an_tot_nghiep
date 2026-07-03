import { useState } from "react";
import {
  ArrowLeftOutlined,
  DeleteOutlined,
  EyeOutlined,
  PlusOutlined,
  SearchOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import {
  Button,
  Col,
  DatePicker,
  Empty,
  Form,
  Image,
  Input,
  Modal,
  Row,
  Select,
  Space,
  Tag,
  Typography,
  Upload,
  message,
} from "antd";
import { useNavigate } from "react-router-dom";

const { TextArea } = Input;

const patients = [
  { value: "BN001", label: "Nguyễn Văn An" },
  { value: "BN002", label: "Trần Thị Bình" },
  { value: "BN003", label: "Lê Quốc Cường" },
];

const filmTypes = [
  { value: "Panorama", label: "Panorama" },
  { value: "Quanh chóp", label: "Quanh chóp" },
  { value: "Bitewing", label: "Bitewing" },
  { value: "Cephalometric", label: "Cephalometric" },
  { value: "CBCT", label: "CBCT" },
];

const demoImages = [
  {
    id: 1,
    patientCode: "BN001",
    patientName: "Nguyễn Văn An",
    filmType: "Panorama",
    date: "02/07/2026",
    doctor: "BS. Minh",
    note: "Theo dõi răng khôn hàm dưới.",
    result: "Răng 38 mọc lệch, cần tư vấn nhổ răng khôn.",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    patientCode: "BN002",
    patientName: "Trần Thị Bình",
    filmType: "Quanh chóp",
    date: "29/06/2026",
    doctor: "BS. Hạnh",
    note: "Kiểm tra vùng răng 16.",
    result: "Vùng quanh chóp ổn định, hẹn tái khám sau 3 tháng.",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function XQuangRang() {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [images, setImages] = useState(demoImages);
  const [keyword, setKeyword] = useState("");
  const [filmFilter, setFilmFilter] = useState("all");
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(null);

  const filtered = images.filter((item) => {
    const matchKeyword =
      item.patientName.toLowerCase().includes(keyword.toLowerCase()) ||
      item.patientCode.toLowerCase().includes(keyword.toLowerCase()) ||
      item.result.toLowerCase().includes(keyword.toLowerCase());

    const matchFilm = filmFilter === "all" || item.filmType === filmFilter;

    return matchKeyword && matchFilm;
  });

  const handleAdd = (values) => {
    const patient = patients.find((p) => p.value === values.patientCode);
    const file = values.file?.[0]?.originFileObj;

    setImages((prev) => [
      {
        id: Date.now(),
        patientCode: values.patientCode,
        patientName: patient?.label || "",
        filmType: values.filmType,
        date: values.date?.format("DD/MM/YYYY") || "",
        doctor: values.doctor || "Chưa cập nhật",
        note: values.note || "",
        result: values.result || "",
        image: file
          ? URL.createObjectURL(file)
          : "https://images.unsplash.com/photo-1581595219315-a187dd40c322?auto=format&fit=crop&w=1200&q=80",
      },
      ...prev,
    ]);

    message.success("Đã thêm ảnh X-quang");
    form.resetFields();
    setOpen(false);
  };

  const handleDelete = (id) => {
    setImages((prev) => prev.filter((item) => item.id !== id));
    message.success("Đã xóa ảnh");
  };

  return (
    <div style={{ minHeight: "100vh", padding: 24, background: "#f4f7fb" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
            Quay lại
          </Button>
          <Typography.Title level={2} style={{ margin: 0 }}>
            Ảnh X-quang răng
          </Typography.Title>
          <Typography.Text type="secondary">
            Quản lý ảnh chụp X-quang theo từng bệnh nhân
          </Typography.Text>
        </div>

        <Button type="primary" size="large" icon={<PlusOutlined />} onClick={() => setOpen(true)}>
          Thêm ảnh
        </Button>
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} md={16}>
          <Input
            size="large"
            prefix={<SearchOutlined />}
            placeholder="Tìm bệnh nhân, mã bệnh nhân, kết luận..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </Col>

        <Col xs={24} md={8}>
          <Select
            size="large"
            value={filmFilter}
            onChange={setFilmFilter}
            style={{ width: "100%" }}
            options={[{ value: "all", label: "Tất cả loại phim" }, ...filmTypes]}
          />
        </Col>
      </Row>

      {filtered.length === 0 ? (
        <div style={{ background: "#fff", borderRadius: 8, padding: 80 }}>
          <Empty description="Chưa có ảnh X-quang" />
        </div>
      ) : (
        <Row gutter={[16, 16]}>
          {filtered.map((item) => (
            <Col xs={24} md={12} xl={8} key={item.id}>
              <div style={{ background: "#fff", borderRadius: 8, overflow: "hidden", border: "1px solid #e5e7eb" }}>
                <div style={{ position: "relative", height: 220, background: "#111827" }}>
                  <Image
                    src={item.image}
                    preview={false}
                    style={{ width: "100%", height: 220, objectFit: "cover", opacity: 0.9 }}
                  />
                  <Tag color="blue" style={{ position: "absolute", top: 12, left: 12 }}>
                    {item.filmType}
                  </Tag>
                </div>

                <div style={{ padding: 16 }}>
                  <Typography.Title level={5} style={{ margin: 0 }}>
                    {item.patientName}
                  </Typography.Title>
                  <Typography.Text type="secondary">
                    {item.patientCode} · {item.date}
                  </Typography.Text>

                  <Typography.Paragraph style={{ marginTop: 12, marginBottom: 6 }}>
                    <b>Kết luận:</b> {item.result || "Chưa có kết luận"}
                  </Typography.Paragraph>

                  <Typography.Paragraph type="secondary" ellipsis={{ rows: 2 }}>
                    <b>Ghi chú:</b> {item.note || "Không có ghi chú"}
                  </Typography.Paragraph>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Typography.Text type="secondary">{item.doctor}</Typography.Text>

                    <Space>
                      <Button icon={<EyeOutlined />} onClick={() => setPreview(item)}>
                        Xem
                      </Button>
                      <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(item.id)} />
                    </Space>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      )}

      <Modal
        title="Thêm ảnh X-quang"
        open={open}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        okText="Lưu"
        cancelText="Hủy"
        width={760}
      >
        <Form form={form} layout="vertical" onFinish={handleAdd}>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item name="patientCode" label="Bệnh nhân" rules={[{ required: true }]}>
                <Select options={patients} placeholder="Chọn bệnh nhân" />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item name="filmType" label="Loại phim" rules={[{ required: true }]}>
                <Select options={filmTypes} placeholder="Chọn loại phim" />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item name="date" label="Ngày chụp">
                <DatePicker format="DD/MM/YYYY" style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item name="doctor" label="Bác sĩ đọc phim">
                <Input placeholder="Nhập tên bác sĩ" />
              </Form.Item>
            </Col>

            <Col xs={24}>
              <Form.Item
                name="file"
                label="Ảnh X-quang"
                valuePropName="fileList"
                getValueFromEvent={(e) => e?.fileList}
              >
                <Upload beforeUpload={() => false} maxCount={1} accept="image/*" listType="picture">
                  <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
                </Upload>
              </Form.Item>
            </Col>

            <Col xs={24}>
              <Form.Item name="result" label="Kết luận">
                <TextArea rows={3} placeholder="Nhập kết luận sau khi xem phim" />
              </Form.Item>
            </Col>

            <Col xs={24}>
              <Form.Item name="note" label="Ghi chú">
                <TextArea rows={3} placeholder="Nhập ghi chú" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      <Modal
        title={preview ? `${preview.filmType} - ${preview.patientName}` : ""}
        open={!!preview}
        onCancel={() => setPreview(null)}
        footer={null}
        width={980}
      >
        {preview && (
          <>
            <Image
              src={preview.image}
              style={{ width: "100%", maxHeight: 560, objectFit: "contain", background: "#111827" }}
            />
            <Typography.Paragraph style={{ marginTop: 16 }}>
              <b>Kết luận:</b> {preview.result}
            </Typography.Paragraph>
          </>
        )}
      </Modal>
    </div>
  );
}