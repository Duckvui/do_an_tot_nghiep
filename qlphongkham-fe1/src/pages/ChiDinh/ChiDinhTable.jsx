import React from 'react';

import {

    Table,
    Tag,
    Badge,
    Button,
    Space,
    Card,
    Typography,
    Avatar

} from 'antd';

import {

    PlayCircleOutlined,
    UserOutlined,
    MedicineBoxOutlined

} from '@ant-design/icons';

const { Text } = Typography;

const ChiDinhTable = ({
    dataSource,
    loading,
    onAction
}) => {

    const columns = [

        {
            title: 'Giờ đến',

            key: 'thoi_gian',

            width: 100,

            render: (_, record) => {

                return (
                    record
                        ?.danh_sach?.[0]
                        ?.dich_vu?.[0]
                        ?.thoi_gian
                ) || '--:--';
            }
        },

        {
            title: 'Bệnh nhân',

            width: 220,

            render: (_, r) => (

                <Space align="center">

                    <Avatar
                        size={42}
                        icon={<UserOutlined />}
                        style={{
                            background:
                                '#1677ff'
                        }}
                    />

                    <div>

                        <div
                            style={{
                                fontWeight: 700,
                                fontSize: 15
                            }}
                        >
                            {r.ten_bn}
                        </div>

                        <Text
                            type="secondary"
                        >
                            {r.ma_bn}
                        </Text>

                    </div>

                </Space>
            )
        },

        {
            title: 'Nội dung thực hiện',

            dataIndex: 'danh_sach',

            width: 380,

            render: (danh_sach) => (

                <div

                    style={{

                        display: 'flex',

                        flexDirection: 'column',

                        gap: 10
                    }}
                >

                    {
                        danh_sach?.map(

                            (item, idx) => (

                                <Card

                                    key={idx}

                                    size="small"

                                    style={{

                                        borderRadius: 12,

                                        background:
                                            '#fafafa'
                                    }}
                                >

                                    <div
                                        style={{
                                            marginBottom: 8
                                        }}
                                    >

                                        <Tag
                                            color="volcano"
                                        >

                                            Răng {
                                                item.rang
                                            }

                                        </Tag>

                                    </div>

                                    <Space

                                        wrap

                                        size={[8, 8]}
                                    >

                                        {
                                            item
                                                ?.dich_vu
                                                ?.map(

                                                    (dv) => (

                                                        <Tag

                                                            key={dv.id}

                                                            color="blue"

                                                            icon={
                                                                <MedicineBoxOutlined />
                                                            }

                                                            style={{
                                                                padding:
                                                                    '6px 10px',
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

                </div>
            )
        },

        {
            title: 'Bác sĩ chỉ định',

            dataIndex: 'bac_si_kham',

            width: 180,

            render: (text) => (

                <Tag
                    color="purple"
                >
                    {text}
                </Tag>
            )
        },

        {
            title: 'Trạng thái',

            key: 'trang_thai',

            width: 140,

            render: (_, record) => {

                const isProcessing =

                    record
                        ?.danh_sach
                        ?.some(

                            item =>

                                item
                                    ?.dich_vu
                                    ?.some(

                                        dv =>

                                            dv.trang_thai ===
                                            'dang_thuc_hien'
                                    )
                        );

                return isProcessing

                    ? (

                        <Badge
                            status="processing"
                            text="Đang làm"
                        />
                    )

                    : (

                        <Badge
                            status="warning"
                            text="Đang đợi"
                        />
                    );
            }
        },

        {
            title: 'Thao tác',

            key: 'action',

            width: 160,

            fixed: 'right',

            render: (_, record) => (

                <Button

                    type="primary"

                    icon={
                        <PlayCircleOutlined />
                    }

                    onClick={() =>
                        onAction(record)
                    }

                    style={{

                        borderRadius: 10,

                        fontWeight: 600
                    }}
                >

                    Mở ca làm

                </Button>
            )
        }
    ];

    return (

        <Table

            dataSource={dataSource}

            columns={columns}

            rowKey="kham_benh_id"

            bordered

            loading={loading}

            pagination={{
                pageSize: 5
            }}

            scroll={{
                x: 1200
            }}

            style={{
                marginTop: 20
            }}
        />
    );
};

export default ChiDinhTable;