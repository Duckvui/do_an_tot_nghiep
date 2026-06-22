import React, {
    useEffect,
    useState
} from 'react';

import {
    Modal,
    Form,
    Input,
    InputNumber,
    Row,
    Col,
    Select,
    Radio,
} from 'antd';

const ThuocModal = ({
    visible,
    item,
    thuocList = [],
    onCancel,
    onSave,
}) => {

    const [form] = Form.useForm();

    const [type, setType] =
        useState('create');

    useEffect(() => {

        if (visible) {

            if (item) {

                form.setFieldsValue(item);

                setType('edit');

            } else {

                form.resetFields();

                setType('create');

            }

        }

    }, [visible, item, form]);

    const handleOk = () => {

        form.validateFields()
            .then((values) => {

                onSave({
                    ...values,
                    type,
                });

            })
            .catch((info) => {

                console.log(info);

            });

    };

    const getTitle = () => {

        if (type === 'import') {
            return '📦 Nhập tồn thuốc';
        }

        if (type === 'edit') {
            return '✏️ Chỉnh sửa thuốc';
        }

        return '➕ Thêm thuốc';
    };

    return (

        <Modal

            title={getTitle()}

            open={visible}

            onOk={handleOk}

            onCancel={onCancel}

            width={700}

            okText="Lưu"

            cancelText="Hủy"

        >

            <Form
                form={form}
                layout="vertical"
            >

                {/* ======================================
                    CHỌN LOẠI
                ====================================== */}

                {

                    !item

                    &&

                    <Form.Item
                        label="Loại thao tác"
                    >

                        <Radio.Group

                            value={type}

                            onChange={(e) => {

                                setType(
                                    e.target.value
                                );

                                form.resetFields();

                            }}
                        >

                            <Radio value="create">

                                ➕ Thêm thuốc mới

                            </Radio>

                            <Radio value="import">

                                📦 Nhập tồn thuốc có sẵn

                            </Radio>

                        </Radio.Group>

                    </Form.Item>
                }

                {/* ======================================
                    NHẬP TỒN
                ====================================== */}

                {

                    type === 'import'

                    &&

                    <>

                        <Form.Item

                            name="thuoc_id"

                            label="Chọn thuốc"

                            rules={[
                                {
                                    required: true,
                                    message:
                                    'Vui lòng chọn thuốc',
                                },
                            ]}
                        >

                            <Select
                                placeholder="
                                    Chọn thuốc trong kho
                                "
                                showSearch
                                optionFilterProp="children"
                            >

                                {

                                    thuocList.map(
                                        (item) => (

                                        <Select.Option

                                            key={item.id}

                                            value={item.id}

                                        >

                                            {

                                                item.ten_thuoc

                                            }

                                            {" - Tồn: "}

                                            {

                                                item.so_luong_ton

                                            }

                                        </Select.Option>
                                    ))
                                }

                            </Select>

                        </Form.Item>

                        <Row gutter={16}>

                            <Col span={12}>

                                <Form.Item

                                    name="so_luong_ton"

                                    label="
                                        Số lượng nhập thêm
                                    "

                                    rules={[
                                        {
                                            required: true,
                                            message:
                                            'Nhập số lượng',
                                        },
                                    ]}
                                >

                                    <InputNumber
                                        style={{
                                            width: '100%',
                                        }}
                                        min={1}
                                    />

                                </Form.Item>

                            </Col>

                            {/* =========================
                                GIÁ NHẬP
                            ========================= */}

                            <Col span={12}>

                                <Form.Item
                                    name="gia_nhap"
                                    label="Giá nhập"
                                    rules={[
                                        {
                                            required: true,
                                            message:
                                            'Nhập giá nhập',
                                        },
                                    ]}
                                >

                                    <InputNumber
                                        style={{
                                            width: '100%',
                                        }}
                                        min={0}
                                    />

                                </Form.Item>

                            </Col>

                        </Row>

                        <Form.Item
                            name="ghi_chu"
                            label="Ghi chú"
                        >

                            <Input.TextArea
                                rows={3}
                            />

                        </Form.Item>

                    </>
                }

                {/* ======================================
                    THÊM MỚI + EDIT
                ====================================== */}

                {

                    type !== 'import'

                    &&

                    <>

                        <Form.Item
                            name="ten_thuoc"
                            label="Tên thuốc"
                            rules={[
                                {
                                    required: true,
                                    message:
                                    'Nhập tên thuốc',
                                },
                            ]}
                        >

                            <Input />

                        </Form.Item>

                        <Row gutter={16}>

                            <Col span={12}>

                                <Form.Item
                                    name="don_vi"
                                    label="Đơn vị"
                                    rules={[
                                        {
                                            required: true,
                                        },
                                    ]}
                                >

                                    <Input />

                                </Form.Item>

                            </Col>

                            {/* =========================
                                GIÁ NHẬP
                            ========================= */}

                            <Col span={12}>

                                <Form.Item
                                    name="gia_nhap"
                                    label="Giá nhập"
                                    rules={[
                                        {
                                            required: true,
                                        },
                                    ]}
                                >

                                    <InputNumber
                                        style={{
                                            width:
                                            '100%',
                                        }}
                                        min={0}
                                    />

                                </Form.Item>

                            </Col>

                        </Row>

                        <Row gutter={16}>

                            {/* =========================
                                GIÁ BÁN
                            ========================= */}

                            <Col span={12}>

                                <Form.Item
                                    name="gia"
                                    label="Giá bán"
                                    rules={[
                                        {
                                            required: true,
                                        },
                                    ]}
                                >

                                    <InputNumber
                                        style={{
                                            width:
                                            '100%',
                                        }}
                                        min={0}
                                    />

                                </Form.Item>

                            </Col>

                            {/* =========================
                                TRẠNG THÁI
                            ========================= */}

                            <Col span={12}>

                                <Form.Item
                                    name="trang_thai"
                                    label="Trạng thái"
                                    initialValue="nhap_kho"
                                >

                                    <Select>

                                        <Select.Option
                                            value="nhap_kho"
                                        >

                                            Nhập kho

                                        </Select.Option>

                                        <Select.Option
                                            value="xuat_kho"
                                        >

                                            Xuất kho

                                        </Select.Option>

                                        <Select.Option
                                            value="tieu_hao"
                                        >

                                            Tiêu hao

                                        </Select.Option>

                                    </Select>

                                </Form.Item>

                            </Col>

                        </Row>

                        {/* =========================
                            SỐ LƯỢNG
                        ========================= */}

                        <Form.Item
                            name="so_luong_ton"
                            label="Số lượng"
                            rules={[
                                {
                                    required: true,
                                    message:
                                    'Nhập số lượng',
                                },
                            ]}
                        >

                            <InputNumber
                                style={{
                                    width: '100%',
                                }}
                                min={1}
                            />

                        </Form.Item>

                        {/* =========================
                            GHI CHÚ
                        ========================= */}

                        <Form.Item
                            name="ghi_chu"
                            label="Ghi chú"
                        >

                            <Input.TextArea
                                rows={3}
                            />

                        </Form.Item>

                    </>
                }

            </Form>

        </Modal>

    );

};

export default ThuocModal;