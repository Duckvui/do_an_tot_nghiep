import React, {
    useState
} from 'react';

import {
    Form,
    Select,
    InputNumber,
    Button,
    message
} from 'antd';

import {
    create
} from '../../services/api';

const FormXuatVatTu = ({
    vatTus,
    phongs,
    onRefresh
}) => {

    const [form] =
        Form.useForm();

    const [maxStock, setMaxStock] =
        useState(0);

    // ======================================================
    // CHỌN VẬT TƯ
    // ======================================================

    const handleSelectChange = (
        value
    ) => {

        const selected =
            vatTus.find(
                item =>
                item.id === value
            );

        if (selected) {

            setMaxStock(
                Number(
                    selected.so_luong_ton
                )
            );

            // reset số lượng

            form.setFieldsValue({

                so_luong: 1
            });
        }
    };

    // ======================================================
    // CHANGE SỐ LƯỢNG
    // ======================================================

    const handleQuantityChange = (
        value
    ) => {

        if (
            value > maxStock
        ) {

            form.setFieldsValue({

                so_luong: maxStock
            });

            message.warning(

                `Tồn kho chỉ còn ${maxStock}`
            );
        }
    };

    // ======================================================
    // SUBMIT
    // ======================================================

    const onFinish = async (
        values
    ) => {

        try {

            // =========================
            // VALIDATE
            // =========================

            if (
                values.so_luong > maxStock
            ) {

                message.error(

                    `Chỉ còn ${maxStock} trong kho`
                );

                return;
            }

            // =========================
            // API
            // =========================

            await create(
                'vat-tu/xuat-kho',
                values
            );

            message.success(
                "Xuất kho thành công!"
            );

            form.resetFields();

            setMaxStock(0);

            onRefresh();

        } catch (error) {

            console.error(error);

            message.error(

                error?.response?.data?.message

                || "Xuất kho thất bại!"
            );
        }
    };

    return (

        <div
            className="
                bg-white
                rounded-2xl
                border
                border-slate-200
                p-4
                shadow-sm
            "
        >

            {/* =========================
                TITLE
            ========================= */}

            <div
                className="
                    mb-4
                "
            >

                <h3
                    className="
                        text-base
                        font-semibold
                        text-slate-700
                        mb-1
                    "
                >

                    🚀 Xuất vật tư

                </h3>

                <p
                    className="
                        text-xs
                        text-slate-500
                    "
                >

                    Xuất vật tư cho phòng khám

                </p>

            </div>

            {/* =========================
                FORM
            ========================= */}

            <Form

                form={form}

                layout="inline"

                onFinish={onFinish}

                className="
                    flex
                    flex-wrap
                    gap-2
                "
            >

                {/* =========================
                    PHÒNG
                ========================= */}

                <Form.Item

                    name="phong_id"

                    rules={[

                        {
                            required: true,
                            message: 'Chọn phòng'
                        }
                    ]}
                >

                    <Select

                        placeholder="Phòng"

                        style={{
                            width: 150
                        }}
                    >

                        {

                            phongs?.map(
                                (p) => (

                                <Select.Option

                                    key={p.id}

                                    value={p.id}
                                >

                                    🏥 {p.ten_phong}

                                </Select.Option>
                            ))
                        }

                    </Select>

                </Form.Item>

                {/* =========================
                    VẬT TƯ
                ========================= */}

                <Form.Item

                    name="vat_tu_id"

                    rules={[

                        {
                            required: true,
                            message: 'Chọn vật tư'
                        }
                    ]}
                >

                    <Select

                        placeholder="Vật tư"

                        style={{
                            width: 220
                        }}

                        onChange={
                            handleSelectChange
                        }
                    >

                        {

                            vatTus.map(
                                (item) => (

                                <Select.Option

                                    key={item.id}

                                    value={item.id}

                                    disabled={
                                        item.so_luong_ton <= 0
                                    }
                                >

                                    📦 {item.ten_vat_tu}

                                    {" "}

                                    (
                                    {
                                        item.so_luong_ton
                                    }
                                    )

                                </Select.Option>
                            ))
                        }

                    </Select>

                </Form.Item>

                {/* =========================
                    SỐ LƯỢNG
                ========================= */}

                <Form.Item

                    name="so_luong"

                    rules={[

                        {
                            required: true,
                            message: 'Nhập số lượng'
                        },

                        () => ({

                            validator(_, value) {

                                if (!value) {

                                    return Promise.resolve();
                                }

                                if (
                                    value > maxStock
                                ) {

                                    return Promise.reject(

                                        new Error(

                                            `Chỉ còn ${maxStock} trong kho`
                                        )
                                    );
                                }

                                return Promise.resolve();
                            }
                        })
                    ]}
                >

                    <InputNumber

                        min={1}

                        max={maxStock}

                        placeholder="SL"

                        onChange={
                            handleQuantityChange
                        }

                        style={{
                            width: 100
                        }}
                    />

                </Form.Item>

                {/* =========================
                    BUTTON
                ========================= */}

                <Form.Item>

                    <Button

                        type="primary"

                        danger

                        htmlType="submit"

                        className="
                            rounded-xl
                            px-4
                            font-medium
                            shadow-sm
                        "
                    >

                        Xuất kho

                    </Button>

                </Form.Item>

            </Form>

            {/* =========================
                STOCK
            ========================= */}

            <div
                className="
                    mt-3
                    text-xs
                    text-slate-500
                "
            >

                Tồn kho hiện tại:

                <span
                    className="
                        ml-1
                        font-semibold
                        text-red-500
                    "
                >

                    {maxStock}

                </span>

            </div>

        </div>
    );
};

export default FormXuatVatTu;