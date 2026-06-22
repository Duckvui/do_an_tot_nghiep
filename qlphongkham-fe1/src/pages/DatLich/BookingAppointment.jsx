import React, { useState, useEffect } from 'react';

import AddBookingModal from './AddBookingModal';

import {
    Button,
    Input,
    DatePicker,
    Popconfirm,
    Tooltip,
    Table,
    message,
    Row,
    Col,
    Typography
} from 'antd';

import {
    CalendarDays,
    User,
    Eye,
    Pencil,
    Trash2,
    CheckCircle2,
    Plus
} from 'lucide-react';

import dayjs from 'dayjs';

import {
    getAll,
    update,
    remove
} from '../../services/api';
const {Title} = Typography;
const BookingManager = () => {

    // FORM
    const [openAddModal, setOpenAddModal] = useState(false);

    // DATA
    const [data, setData] = useState([]);

    const [loading, setLoading] = useState(false);

    // DETAIL
    const [viewData, setViewData] = useState(null);

    // FILTER
    const [filterDate, setFilterDate] = useState(null);

    const [searchPatient, setSearchPatient] = useState('');

    const [searchDoctor, setSearchDoctor] = useState('');

    const [searchTime, setSearchTime] = useState('');

    useEffect(() => {

        fetchAppointments();

    }, []);

    // FETCH
    const fetchAppointments = async () => {

        setLoading(true);

        try {

            const res =
                await getAll('manage/dat-lich');

            console.log('DATA:', res);

            if (Array.isArray(res)) {

                setData(res);

            } else if (res?.data) {

                setData(res.data);

            } else {

                setData([]);
            }

        } catch (err) {

            console.log(err);

            message.error(
                'Không thể tải dữ liệu'
            );

        } finally {

            setLoading(false);
        }
    };

    // DELETE
    const handleDelete = async (id) => {

        try {

            await remove(
                'manage/dat-lich',
                id
            );

            message.success(
                'Đã xóa lịch hẹn'
            );

            fetchAppointments();

        } catch (err) {

            message.error(
                'Không thể xóa'
            );
        }
    };

    // CHECK IN
    const handleCheckIn = async (id) => {

        try {

            await update(
                'manage/dat-lich',
                id,
                {
                    tinh_trang: 'da_den'
                }
            );

            message.success(
                'Check-in thành công'
            );

            fetchAppointments();

        } catch (err) {

            message.error(
                'Lỗi cập nhật trạng thái'
            );
        }
    };

    // TABLE
    const columns = [

        {
            title: 'Ngày khám',

            render: (_, record) => (

                <div className="flex flex-col">

                    <span className="font-semibold text-slate-700">

                        {record.gio_hen}

                    </span>

                    <span className="text-xs text-slate-500">

                        {
                            dayjs(
                                record.ngay_hen
                            ).format(
                                'DD/MM/YYYY'
                            )
                        }

                    </span>

                </div>
            )
        },

        {
            title: 'Bệnh nhân',

            render: (_, record) => (

                <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">

                        <User
                            size={16}
                            className="text-blue-600"
                        />

                    </div>

                    <div>

                        <p className="font-semibold text-slate-700 m-0">

                            {
                                record.benh_nhan
                                    ?.username
                            }

                        </p>

                        <p className="text-xs text-slate-400 m-0">

                            {
                                record.benh_nhan
                                    ?.email
                            }

                        </p>

                    </div>

                </div>
            )
        },

        {
            title: 'Bác sĩ',

            render: (_, record) => (

                <span className="font-medium text-slate-700">

                    BS.
                    {' '}
                    {
                        record.bac_si
                            ?.ho_ten
                    }

                </span>
            )
        },

        {
            title: 'Trạng thái',

            render: (_, record) => {

                let style =
                    'bg-yellow-100 text-yellow-700';

                let text =
                    'Chờ xác nhận';

                if (
                    record.tinh_trang ===
                    'da_den'
                ) {

                    style =
                        'bg-green-100 text-green-700';

                    text =
                        'Đã đến';
                }

                if (
                    record.tinh_trang ===
                    'dang_kham'
                ) {

                    style =
                        'bg-blue-100 text-blue-700';

                    text =
                        'Đang khám';
                }

                if (
                    record.tinh_trang ===
                    'hoan_thanh'
                ) {

                    style =
                        'bg-cyan-100 text-cyan-700';

                    text =
                        'Hoàn thành';
                }

                if (
                    record.tinh_trang ===
                    'huy'
                ) {

                    style =
                        'bg-red-100 text-red-700';

                    text =
                        'Đã hủy';
                }

                return (

                    <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${style}`}
                    >

                        {text}

                    </span>
                );
            }
        },

        {
            title: 'Thao tác',

            render: (_, record) => (

                <div className="flex gap-2">

                    <Tooltip title="Chi tiết">

                        <Button
                            className="!rounded-xl"
                            icon={
                                <Eye size={16} />
                            }
                            onClick={() =>
                                setViewData(record)
                            }
                        />

                    </Tooltip>

                    <Tooltip title="Check-in">

                        <Button
                            type="primary"
                            className="!bg-green-500 !rounded-xl"
                            icon={
                                <CheckCircle2 size={16} />
                            }
                            onClick={() =>
                                handleCheckIn(
                                    record.id
                                )
                            }
                        />

                    </Tooltip>

                    <Popconfirm
                        title="Xóa lịch hẹn?"
                        onConfirm={() =>
                            handleDelete(record.id)
                        }
                    >

                        <Button
                            danger
                            className="!rounded-xl"
                            icon={
                                <Trash2 size={16} />
                            }
                        />

                    </Popconfirm>

                </div>
            )
        }
    ];

    return (

        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-7xl mx-auto">

                <div className="bg-white rounded-3xl shadow-sm p-6">

                    {/* HEADER */}

                    <div className="flex items-center justify-between mb-8">

                        <div>

                            <Row justify="space-between" align="middle" className="mb-6" gutter={850}>
                            <Col>
                                <Title level={3} style={{ marginBottom: 0 }}>Quản lý đặt lịch</Title>
                            </Col>
                            <Col>
                                <Button type="primary"  onClick={() => setOpenAddModal(true)}>
                                Thêm lịch hẹn
                                </Button>
                            </Col>
                            </Row>

                        </div>

                    </div>

                    {/* FILTER */}

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

                        <DatePicker
                            size="large"
                            className="w-full"
                            format="DD/MM/YYYY"
                            placeholder="Lọc theo ngày"
                            value={filterDate}
                            onChange={(value) =>
                                setFilterDate(value)
                            }
                        />

                        <Input
                            placeholder="Tên bệnh nhân..."
                            size="large"
                            value={searchPatient}
                            onChange={(e) =>
                                setSearchPatient(
                                    e.target.value
                                )
                            }
                        />

                        <Input
                            placeholder="Tên bác sĩ..."
                            size="large"
                            value={searchDoctor}
                            onChange={(e) =>
                                setSearchDoctor(
                                    e.target.value
                                )
                            }
                        />

                        <Input
                            placeholder="Giờ khám..."
                            size="large"
                            value={searchTime}
                            onChange={(e) =>
                                setSearchTime(
                                    e.target.value
                                )
                            }
                        />

                    </div>

                    {/* TABLE */}

                    <Table
                        columns={columns}

                        dataSource={data.filter((item) => {

                            const matchDate =
                                !filterDate ||

                                dayjs(
                                    item.ngay_hen
                                ).format(
                                    'YYYY-MM-DD'
                                ) ===

                                filterDate.format(
                                    'YYYY-MM-DD'
                                );

                            const matchPatient =

                                !searchPatient ||

                                (
                                    item.benh_nhan
                                        ?.username || ''
                                )
                                    .toLowerCase()
                                    .includes(
                                        searchPatient.toLowerCase()
                                    );

                            const matchDoctor =

                                !searchDoctor ||

                                (
                                    item.bac_si
                                        ?.ho_ten || ''
                                )
                                    .toLowerCase()
                                    .includes(
                                        searchDoctor.toLowerCase()
                                    );

                            const matchTime =

                                !searchTime ||

                                (
                                    item.gio_hen || ''
                                )
                                    .toLowerCase()
                                    .includes(
                                        searchTime.toLowerCase()
                                    );

                            return (
                                matchDate &&
                                matchPatient &&
                                matchDoctor &&
                                matchTime
                            );

                        })}

                        rowKey="id"

                        loading={loading}

                        pagination={{
                            pageSize: 10,
                            showSizeChanger: false
                        }}
                    />

                </div>

            </div>

            {/* ADD MODAL */}

            <AddBookingModal
                open={openAddModal}
                onClose={() =>
                    setOpenAddModal(false)
                }
                onSuccess={() =>
                    fetchAppointments()
                }
            />

        </div>
    );
};

export default BookingManager;