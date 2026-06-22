import React, {
    useEffect,
    useState
} from 'react';

import {
    Modal,
    Form,
    Input,
    InputNumber,
    Select
} from 'antd';

const VatTuModal = ({
    visible,
    item,
    onCancel,
    onSave,
    dataSource = []
}) => {

    const [form] = Form.useForm();

    const [loaiNhap, setLoaiNhap] =
        useState('moi');

    // ======================================================
    // SET FORM DATA
    // ======================================================

    useEffect(() => {

        if (visible) {

            // =========================
            // EDIT
            // =========================

            if (item) {

                setLoaiNhap('moi');

                form.setFieldsValue({

                    ten_vat_tu:
                    item.ten_vat_tu,

                    don_vi_tinh:
                    item.don_vi_tinh,

                    gia_von_nhap:
                    item.gia_von_nhap,

                    so_luong_ton:
                    item.so_luong_ton,
                });

            }

            // =========================
            // CREATE
            // =========================

            else {

                setLoaiNhap('moi');

                form.resetFields();

                form.setFieldsValue({

                    loai_nhap:
                    'moi',

                    gia_von_nhap: 0,

                    so_luong_ton: 0,
                });
            }
        }

    }, [visible, item, form]);

    // ======================================================
    // CHANGE TYPE
    // ======================================================

    const handleChangeLoai = (
        value
    ) => {

        setLoaiNhap(value);

        // reset select vật tư

        form.setFieldsValue({

            vat_tu_id: null
        });
    };

    // ======================================================
    // SELECT VẬT TƯ
    // ======================================================

    const handleSelectVatTu = (
        value
    ) => {

        const selected =
            dataSource.find(
                item => item.id === value
            );

        if (selected) {

            form.setFieldsValue({

                don_vi_tinh:
                selected.don_vi_tinh,

                gia_von_nhap:
                selected.gia_von_nhap,
            });
        }
    };

    return (

        <Modal

            title={

                item

                ? "Chỉnh sửa vật tư"

                : "Nhập vật tư"
            }

            open={visible}

            onCancel={onCancel}

            onOk={() => form.submit()}
        >

            <Form

                form={form}

                layout="vertical"

                onFinish={onSave}
            >

                {/* =========================
                    LOẠI NHẬP
                ========================= */}

                {

                    !item && (

                        <Form.Item

                            name="loai_nhap"

                            label="Loại nhập"

                            initialValue="moi"
                        >

                            <Select

                                onChange={
                                    handleChangeLoai
                                }

                                options={[

                                    {
                                        label:
                                        '📦 Nhập vật tư mới',

                                        value:
                                        'moi'
                                    },

                                    {
                                        label:
                                        '➕ Nhập thêm tồn kho',

                                        value:
                                        'ton'
                                    }
                                ]}
                            />

                        </Form.Item>
                    )
                }

                {/* =========================
                    NHẬP TỒN
                ========================= */}

                {

                    form.getFieldValue(
                        'loai_nhap'
                    ) === 'ton'

                    && !item && (

                        <Form.Item

                            name="vat_tu_id"

                            label="Chọn vật tư"

                            rules={[
                                {
                                    required: true,
                                    message:
                                    'Vui lòng chọn vật tư'
                                }
                            ]}
                        >

                            <Select

                                placeholder="
                                    Chọn vật tư có sẵn
                                "

                                onChange={
                                    handleSelectVatTu
                                }
                            >

                                {

                                    dataSource.map(
                                        item => (

                                        <Select.Option

                                            key={
                                                item.id
                                            }

                                            value={
                                                item.id
                                            }
                                        >

                                            {
                                                item.ten_vat_tu
                                            }

                                        </Select.Option>
                                    ))
                                }

                            </Select>

                        </Form.Item>
                    )
                }

                {/* =========================
                    THÊM MỚI
                ========================= */}

                {

                    (
                        form.getFieldValue(
                            'loai_nhap'
                        ) === 'moi'

                        || item
                    ) && (

                        <>
                            <Form.Item

                                name="ten_vat_tu"

                                label="Tên vật tư"

                                rules={[
                                    {
                                        required: true,
                                        message:
                                        'Vui lòng nhập tên vật tư'
                                    }
                                ]}
                            >

                                <Input />

                            </Form.Item>

                            <Form.Item

                                name="don_vi_tinh"

                                label="Đơn vị tính"

                                rules={[
                                    {
                                        required: true,
                                        message:
                                        'Vui lòng nhập đơn vị tính'
                                    }
                                ]}
                            >

                                <Input

                                    placeholder="
                                        Ví dụ:
                                        Cái,
                                        Hộp,
                                        Bộ...
                                    "
                                />

                            </Form.Item>
                        </>
                    )
                }

                {/* =========================
                    GIÁ NHẬP
                ========================= */}

                <Form.Item

                    name="gia_von_nhap"

                    label="Giá nhập"

                    rules={[
                        {
                            required: true,
                            message:
                            'Vui lòng nhập giá nhập'
                        }
                    ]}
                >

                    <InputNumber

                        style={{
                            width: '100%'
                        }}

                        min={0}

                        formatter={

                            value =>

                            `${value}`

                            .replace(

                                /\B(?=(\d{3})+(?!\d))/g,

                                ','
                            )
                        }
                    />

                </Form.Item>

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
                            'Vui lòng nhập số lượng'
                        }
                    ]}
                >

                    <InputNumber

                        style={{
                            width: '100%'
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

            </Form>

        </Modal>
    );
};

export default VatTuModal;