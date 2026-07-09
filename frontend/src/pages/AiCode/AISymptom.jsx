import { useState } from "react";
import { create } from "../../services/api";
import { useNavigate } from "react-router-dom";
import {
    Avatar,
    Button,
    Card,
    Empty,
    Input,
    List,
    Space,
    Spin,
    Tag,
    Typography,
    message
} from "antd";
import {
    CalendarOutlined,
    CloseOutlined,
    MedicineBoxOutlined,
    MessageOutlined,
    RobotOutlined,
    SendOutlined,
    UserOutlined
} from "@ant-design/icons";
import "./AISymptom.css";

const { TextArea } = Input;
const { Text, Title } = Typography;

export default function AISymptom() {
    const [symptom, setSymptom] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [submittedSymptom, setSubmittedSymptom] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const analyze = async () => {
        const cleanSymptom = symptom.trim();

        if (!cleanSymptom) {
            message.warning("Vui lòng nhập triệu chứng.");
            return;
        }

        setLoading(true);
        setResult(null);
        setSubmittedSymptom(cleanSymptom);

        try {
            const data = await create("/ai/analyze", {
                symptom: cleanSymptom
            });

            setResult(data);
        } catch (err) {
            message.error(err.message || "Không thể phân tích.");
        } finally {
            setLoading(false);
            setSubmittedSymptom("");
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            analyze();
        }
    };

    const possibleDiseases = result?.ai?.benh_co_the || [];
    const doctors = result?.bac_si || [];

    return (
        <div className="ai-symptom-page">
            <button
                type="button"
                className={`ai-chat-toggle ${isOpen ? "ai-chat-toggle-open" : ""}`}
                onClick={() => setIsOpen((current) => !current)}
            >
                {isOpen ? <CloseOutlined /> : <MessageOutlined />}
                <span>{isOpen ? "Thu gọn" : "Chat với AI"}</span>
            </button>

            {isOpen && (
                <section className="ai-chat-shell">
                    <div className="ai-chat-header">
                        <Space align="center" size={14}>
                            <Avatar
                                size={52}
                                icon={<RobotOutlined />}
                                className="ai-chat-avatar"
                            />
                            <div>
                                <Title level={3} className="ai-chat-title">
                                    AI hỗ trợ chẩn đoán
                                </Title>
                                <Text className="ai-chat-subtitle">
                                    Mô tả triệu chứng răng miệng để AI gợi ý chuyên khoa và bác sĩ phù hợp.
                                </Text>
                            </div>
                        </Space>

                        <Button
                            shape="circle"
                            icon={<CloseOutlined />}
                            className="ai-chat-close"
                            onClick={() => setIsOpen(false)}
                        />
                    </div>

                    <div className="ai-chat-body">
                        <div className="ai-message ai-message-assistant">
                            <Avatar icon={<RobotOutlined />} className="ai-message-avatar" />
                            <div className="ai-bubble">
                                <Text strong>Xin chào, tôi có thể hỗ trợ gì cho bạn?</Text>
                                <Text className="ai-bubble-note">
                                    Hãy nhập các dấu hiệu như đau răng, sưng lợi, ê buốt, chảy máu chân răng...
                                </Text>
                            </div>
                        </div>

                        {submittedSymptom && (
                            <div className="ai-message ai-message-user">
                                <div className="ai-bubble ai-bubble-user">
                                    {submittedSymptom}
                                </div>
                                <Avatar icon={<UserOutlined />} className="ai-message-avatar" />
                            </div>
                        )}

                        {loading && (
                            <div className="ai-message ai-message-assistant">
                                <Avatar icon={<RobotOutlined />} className="ai-message-avatar" />
                                <div className="ai-bubble ai-bubble-loading">
                                    <Spin size="small" />
                                    <span>AI đang phân tích triệu chứng...</span>
                                </div>
                            </div>
                        )}

                        {result && (
                            <div className="ai-message ai-message-assistant">
                                <Avatar icon={<RobotOutlined />} className="ai-message-avatar" />
                                <div className="ai-bubble ai-result-bubble">
                                    <div className="ai-result-heading">
                                        <MedicineBoxOutlined />
                                        <span>Kết quả gợi ý</span>
                                    </div>

                                    {(result.ai?.tra_loi || result.ai?.mo_ta_phong_kham) && (
                                        <Card className="ai-answer-card">
                                            {result.ai?.tra_loi && (
                                                <Text className="ai-answer-text">
                                                    {result.ai.tra_loi}
                                                </Text>
                                            )}

                                            {result.ai?.mo_ta_phong_kham && (
                                                <Text className="ai-clinic-text">
                                                    {result.ai.mo_ta_phong_kham}
                                                </Text>
                                            )}
                                        </Card>
                                    )}

                                    <div className="ai-result-grid">
                                        <Card className="ai-result-card">
                                            <Text className="ai-label">Chuyên khoa</Text>
                                            <div>
                                                <Tag color="blue" className="ai-main-tag">
                                                    {result.ai?.chuyen_khoa || "Đang cập nhật"}
                                                </Tag>
                                            </div>
                                        </Card>

                                        <Card className="ai-result-card">
                                            <Text className="ai-label">Khuyến nghị</Text>
                                            <Text className="ai-recommendation">
                                                {result.ai?.khuyen_nghi || "Bạn nên đặt lịch để bác sĩ kiểm tra trực tiếp."}
                                            </Text>
                                        </Card>
                                    </div>

                                    <div className="ai-section-block">
                                        <Text className="ai-label">Có thể mắc</Text>
                                        <div className="ai-tag-list">
                                            {possibleDiseases.length > 0 ? (
                                                possibleDiseases.map((item) => (
                                                    <Tag key={item} color="red">
                                                        {item}
                                                    </Tag>
                                                ))
                                            ) : (
                                                <Tag>Chưa có dữ liệu</Tag>
                                            )}
                                        </div>
                                    </div>

                                    <div className="ai-section-block">
                                        <div className="ai-doctor-title">
                                            <Title level={4}>Bác sĩ phù hợp</Title>
                                            <Text>{doctors.length} gợi ý</Text>
                                        </div>

                                        {doctors.length > 0 ? (
                                            <List
                                                className="ai-doctor-list"
                                                dataSource={doctors}
                                                renderItem={(doctor) => (
                                                    <List.Item>
                                                        <Card className="ai-doctor-card">
                                                            <div className="ai-doctor-info">
                                                                <Avatar
                                                                    size={54}
                                                                    icon={<UserOutlined />}
                                                                    className="ai-doctor-avatar"
                                                                />
                                                                <div>
                                                                    <Title level={5}>
                                                                        {doctor.ho_ten}
                                                                    </Title>
                                                                    <Text>
                                                                        {doctor.chuyen_khoa}
                                                                    </Text>
                                                                </div>
                                                            </div>

                                                            <div className="ai-service-list">
                                                                {(doctor.dichVu || doctor.dich_vu || []).map((service) => (
                                                                    <Tag key={service.id} color="green">
                                                                        {service.ten_dich_vu}
                                                                    </Tag>
                                                                ))}
                                                            </div>

                                                            <Button
                                                                type="primary"
                                                                icon={<CalendarOutlined />}
                                                                block
                                                                onClick={() => {
                                                                    // Xóa dữ liệu chat
                                                                    setSymptom("");
                                                                    setSubmittedSymptom("");
                                                                    setResult(null);

                                                                    // Chuyển sang trang đặt lịch
                                                                    navigate("/dat-lich", {
                                                                        state: {
                                                                            doctorId: doctor.id,
                                                                            doctorName: doctor.ho_ten,
                                                                            specialty: doctor.chuyen_khoa,
                                                                        },
                                                                    });
                                                                }}
                                                            >
                                                                Đặt lịch với bác sĩ này
                                                            </Button>
                                                        </Card>
                                                    </List.Item>
                                                )}
                                            />
                                        ) : (
                                            <Empty
                                                image={Empty.PRESENTED_IMAGE_SIMPLE}
                                                description="Chưa tìm thấy bác sĩ phù hợp"
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="ai-chat-input">
                        <TextArea
                            rows={3}
                            value={symptom}
                            onChange={(event) => setSymptom(event.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Ví dụ: Tôi bị đau răng hàm, sưng lợi và ê buốt khi uống nước lạnh..."
                        />
                        <Button
                            type="primary"
                            size="large"
                            icon={<SendOutlined />}
                            loading={loading}
                            onClick={analyze}
                        >
                            Gửi
                        </Button>
                    </div>
                </section>
            )}
        </div>
    );
}
