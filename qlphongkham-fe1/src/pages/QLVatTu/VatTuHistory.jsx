import React, {
    useEffect,
    useState
} from 'react';

import {
    Table,
    Tag,
    Typography
} from 'antd';

import {
    getAll
} from '../../services/api';

import dayjs from 'dayjs';

const { Text } = Typography;

const VatTuHistory = ({
    refreshKey
}) => {

    const [history, setHistory] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    // ======================================================
    // FETCH
    // ======================================================

    const fetchHistory = async () => {

        setLoading(true);

        try {

            // =========================
            // API XUẤT KHO
            // =========================

            const xuatData =
                await getAll(
                    'chi-tiet-tieu-hao'
                );

            // =========================
            // API NHẬP KHO
            // =========================

            const nhapData =
                await getAll(
                    'vat-tu-nhap'
                );

            // =========================
            // FORMAT NHẬP
            // =========================

            const formatNhap =

                nhapData.map(
                    item => ({

                        ...item,

                        loai:
                        'nhap',

                        thoi_gian:
                        item.created_at,

                        so_luong:
                        item.so_luong_nhap,

                        don_gia:
                        item.gia_nhap,

                        thanh_tien:

                        Number(
                            item.so_luong_nhap
                        )

                        *

                        Number(
                            item.gia_nhap
                        )
                    })
                );

            // =========================
            // FORMAT XUẤT
            // =========================

            const formatXuat =

                xuatData.map(
                    item => ({

                        ...item,

                        loai:
                        'xuat',

                        thoi_gian:
                        item.created_at,

                        don_gia:
                        item.don_gia_luc_xuat,

                        thanh_tien:
                        item.thanh_tien
                    })
                );

            // =========================
            // GỘP + SORT
            // =========================

            const merged = [

                ...formatNhap,

                ...formatXuat

            ].sort(

                (a, b) =>

                new Date(
                    b.thoi_gian
                )

                -

                new Date(
                    a.thoi_gian
                )
            );

            setHistory(
                merged
            );

        } catch (err) {

            console.error(
                "Lỗi tải lịch sử"
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        fetchHistory();

    }, [refreshKey]);

    // ======================================================
    // COLUMNS
    // ======================================================

    const columns = [

        {
            title: 'Thời gian',

            dataIndex: 'thoi_gian',

            key: 'thoi_gian',

            render: (text) =>

                dayjs(text)
                .format(
                    'DD/MM/YYYY HH:mm'
                ),
        },

        {
            title: 'Loại',

            dataIndex: 'loai',

            key: 'loai',

            render: (val) => (

                val === 'nhap'

                ? (

                    <Tag color="green">

                        + NHẬP

                    </Tag>
                )

                : (

                    <Tag color="red">

                        - XUẤT

                    </Tag>
                )
            )
        },

        {
            title: 'Tên vật tư',

            dataIndex: 'ten_vat_tu',

            key: 'ten_vat_tu',

            render: (text) => (

                <Text strong>

                    {text}

                </Text>
            )
        },

        {
            title: 'Số lượng',

            dataIndex: 'so_luong',

            key: 'so_luong',

            render: (val, record) => (

                <Tag

                    color={

                        record.loai
                        === 'nhap'

                        ? 'green'

                        : 'volcano'
                    }

                    style={{
                        fontWeight:
                        'bold'
                    }}
                >

                    {

                        record.loai
                        === 'nhap'

                        ? '+'

                        : '-'
                    }

                    {val}

                    {' '}

                    {
                        record.don_vi_tinh
                        || 'đv'
                    }

                </Tag>
            )
        },

        {
            title: 'Đơn giá',

            dataIndex: 'don_gia',

            key: 'don_gia',

            align: 'right',

            render: (val) =>

                `${new Intl.NumberFormat(

                    'vi-VN'

                ).format(
                    val || 0
                )}đ`
        },

        {
            title: 'Thành tiền',

            dataIndex: 'thanh_tien',

            key: 'thanh_tien',

            align: 'right',

            render: (val, record) => (

                <Text

                    strong

                    type={

                        record.loai
                        === 'nhap'

                        ? 'success'

                        : 'danger'
                    }
                >

                    {

                        new Intl.NumberFormat(
                            'vi-VN'
                        )

                        .format(val || 0)

                    }đ

                </Text>
            )
        },

        {
            title: 'Ghi chú',

            dataIndex: 'ghi_chu',

            key: 'ghi_chu',

            render: (text) => (

                <Text type="secondary">

                    {text || '--'}

                </Text>
            )
        }
    ];

    return (

        <Table

            columns={columns}

            dataSource={history}

            loading={loading}

            rowKey={(record, index) =>

                `${record.loai}-${record.id}-${index}`
            }

            pagination={{
                pageSize: 8
            }}

            bordered

            size="middle"
        />
    );
};

export default VatTuHistory;