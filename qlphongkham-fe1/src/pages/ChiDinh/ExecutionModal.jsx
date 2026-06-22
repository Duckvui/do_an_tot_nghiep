import React, { useState } from 'react';

import {

    Modal,
    Descriptions,
    Tag,
    Divider,
    Space,
    Button,
    Input,
    Typography,
    Card

} from 'antd';

import {

    PlayCircleOutlined,
    CheckCircleOutlined,
    MedicineBoxOutlined

} from '@ant-design/icons';

const { Text } = Typography;

const ExecutionModal = ({
    visible,
    item,
    status,
    onCancel,
    onTiepNhan,
    onFinish
}) => {

    const [ghiChu, setGhiChu] = useState("");

    if (!item) return null;

    /**
     * LẤY TẤT CẢ ID DỊCH VỤ
     */

    const allServiceIds =

        item?.danh_sach

            ?.flatMap(group =>

                group?.dich_vu?.map(
                    dv => dv.id
                ) || []
            ) || [];

    return (

        <Modal

            title={

                <span>

                    <MedicineBoxOutlined />

                    {' '}

                    CHI TIẾT CA:
                    {' '}
                    {item.ten_bn}

                </span>
            }

            open={visible}

            onCancel={onCancel}

            footer={null}

            width={900}

            centered
        >

            <Descriptions
                bordered
                size="small"
                column={2}
            >

                <Descriptions.Item
                    label="Mã BN"
                >

                    <b>{item.ma_bn}</b>

                </Descriptions.Item>


                <Descriptions.Item
                    label="Triệu chứng"
                    span={2}
                >

                    {
                        item
                            ?.chi_tiet_benh_ly
                            ?.trieu_chung
                    }

                </Descriptions.Item>

                <Descriptions.Item
                    label="Chẩn đoán"
                    span={2}
                >

                    <b>

                        {
                            item
                                ?.chi_tiet_benh_ly
                                ?.chan_doan
                        }

                    </b>

                </Descriptions.Item>

            </Descriptions>

            <Divider>
                Danh sách dịch vụ
            </Divider>

            <Space
                direction="vertical"
                style={{
                    width: '100%'
                }}
                size={14}
            >

                {
                    item?.danh_sach?.map(

                        (group, idx) => (

                            <Card

                                key={idx}

                                size="small"

                                style={{
                                    borderRadius: 12
                                }}
                            >

                                <div
                                    style={{
                                        marginBottom: 12
                                    }}
                                >

                                    <Tag
                                        color="volcano"
                                    >

                                        Răng {
                                            group.rang
                                        }

                                    </Tag>

                                </div>

                                <Space
                                    wrap
                                >

                                    {
                                        group
                                            ?.dich_vu
                                            ?.map(

                                                (dv) => (

                                                    <Tag

                                                        key={dv.id}

                                                        color={

                                                            dv.trang_thai ===
                                                            'dang_thuc_hien'

                                                                ? 'processing'

                                                                : 'blue'
                                                        }

                                                        style={{

                                                            padding:
                                                                '8px 12px',

                                                            borderRadius:
                                                                8
                                                        }}
                                                    >

                                                        {
                                                            dv.ten_dich_vu
                                                        }

                                                    </Tag>
                                                )
                                            )
                                    }

                                </Space>

                            </Card>
                        )
                    )
                }

            </Space>

            {

                status === 'processing'

                &&

                (

                    <div
                        style={{
                            marginTop: 20
                        }}
                    >

                        <b>
                            Ghi chú/Kết quả:
                        </b>

                        <Input.TextArea

                            rows={4}

                            value={ghiChu}

                            style={{
                                marginTop: 10
                            }}

                            placeholder="Nhập diễn biến ca..."

                            onChange={(e) =>
                                setGhiChu(
                                    e.target.value
                                )
                            }
                        />

                    </div>
                )
            }

            <div

                style={{

                    textAlign: 'center',

                    marginTop: 30,

                    padding: 20,

                    background: '#fafafa',

                    borderRadius: 12
                }}
            >

                <Space size="large">

                    <Button

                        size="large"

                        type="primary"

                        icon={
                            <PlayCircleOutlined />
                        }

                        disabled={
                            status !== 'waiting'
                        }

                        onClick={() =>

                            onTiepNhan(
                                allServiceIds
                            )
                        }
                    >

                        Tiếp nhận toàn bộ

                    </Button>

                    <Button

                        size="large"

                        type="primary"

                        danger

                        icon={
                            <CheckCircleOutlined />
                        }

                        disabled={
                            status !== 'processing'
                        }

                        onClick={() =>

                            onFinish(
                                allServiceIds,
                                ghiChu
                            )
                        }
                    >

                        Hoàn thành toàn bộ

                    </Button>

                </Space>

            </div>

        </Modal>
    );
};

export default ExecutionModal;