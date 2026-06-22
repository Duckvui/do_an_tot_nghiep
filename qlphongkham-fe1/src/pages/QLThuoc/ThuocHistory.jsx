import React, {
    useEffect,
    useState
} from "react";

import {
    Table,
    Tag,
    message,
    Card,
    Empty,
} from "antd";

import dayjs from "dayjs";

import {
    getAll
} from "../../services/api";

const ThuocHistory = () => {

    // =========================================
    // STATE
    // =========================================

    const [data, setData] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    // =========================================
    // FETCH
    // =========================================

    const fetchHistory =
        async () => {

            setLoading(true);

            try {

                const res =
                    await getAll(
                        "lich-su-kho-thuoc"
                    );

                console.log(
                    "HISTORY:",
                    res
                );

                // =====================================
                // FIX DATA TABLE
                // =====================================

                let finalData = [];

                // CASE 1
                if (
                    Array.isArray(res)
                ) {

                    finalData = res;

                }

                // CASE 2
                else if (

                    res &&

                    Array.isArray(
                        res.data
                    )

                ) {

                    finalData =
                        res.data;

                }

                // CASE 3
                else if (

                    res &&

                    res.data &&

                    Array.isArray(
                        res.data.data
                    )

                ) {

                    finalData =
                        res.data.data;

                }

                // CASE 4
                else if (

                    res &&

                    Array.isArray(
                        res.results
                    )

                ) {

                    finalData =
                        res.results;

                }

                setData(finalData);

            } catch (err) {

                console.log(err);

                message.error(
                    "Không tải được lịch sử kho!"
                );

            } finally {

                setLoading(false);

            }

        };

    // =========================================
    // LOAD
    // =========================================

    useEffect(() => {

        fetchHistory();

    }, []);

    // =========================================
    // TAG STATUS
    // =========================================

    const renderTrangThai =
        (value) => {

            switch (value) {

                case 'nhap_kho':

                    return (
                        <Tag color="green">

                            NHẬP KHO

                        </Tag>
                    );

                case 'xuat_kho':

                    return (
                        <Tag color="blue">

                            XUẤT KHO

                        </Tag>
                    );

                case 'tieu_hao':

                    return (
                        <Tag color="red">

                            TIÊU HAO

                        </Tag>
                    );

                default:

                    return (
                        <Tag>

                            {value}

                        </Tag>
                    );
            }

        };

    // =========================================
    // COLUMNS
    // =========================================

    const columns = [

        {
            title: 'Thuốc',

            dataIndex: [
                'ten_thuoc'
            ],

            key: 'ten_thuoc',

            render: (text) =>
                text|| "Không có",
        },

        {
            title: 'Trạng thái',

            dataIndex:
                'trang_thai',

            key: 'trang_thai',

            render:
                renderTrangThai,
        },

        {
            title: 'Số lượng',

            dataIndex:
                'so_luong',

            key: 'so_luong',
        },

        {
            title: 'Giá nhập',

            dataIndex:
                'gia_nhap',

            key: 'gia_nhap',

            render: (value) =>

                Number(
                    value || 0
                ).toLocaleString(
                    'vi-VN'
                ) + ' đ',
        },

        {
            title: 'Giá xuất',

            dataIndex:
                'gia_xuat',

            key: 'gia_xuat',

            render: (value) =>

                Number(
                    value || 0
                ).toLocaleString(
                    'vi-VN'
                ) + ' đ',
        },

        {
            title: 'Ghi chú',

            dataIndex:
                'ghi_chu',

            key: 'ghi_chu',

            render: (value) =>

                value || "---",
        },

        {
            title: 'Thời gian',

            dataIndex:
                'created_at',

            key: 'created_at',

            render: (value) =>

                value

                    ? dayjs(value).format(
                        'DD/MM/YYYY HH:mm'
                    )

                    : "---",
        },
    ];

    return (

        <Card
            bordered={false}
            className="
                rounded-2xl
                shadow-sm
            "
        >

            <Table

                rowKey={(record) =>
                    record.id
                }

                loading={loading}

                columns={columns}

                dataSource={
                    Array.isArray(data)
                        ? data
                        : []
                }

                locale={{
                    emptyText:
                        <Empty
                            description="
                                Chưa có lịch sử kho
                            "
                        />
                }}

                pagination={{
                    pageSize: 10,
                }}

            />

        </Card>

    );

};

export default ThuocHistory;