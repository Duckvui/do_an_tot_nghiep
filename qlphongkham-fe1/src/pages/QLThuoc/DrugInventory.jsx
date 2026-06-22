import React, {
    useState,
    useEffect
} from 'react';

import {
    Typography,
    message,
    Tabs,
    Card,
} from 'antd';

import {
    getAll,
    create,
    update,
} from '../../services/api';
import ThuocExport
from './ThuocExport';
import ThuocTable
from './ThuocTable';

import ThuocFilter
from './ThuocFilter';

import ThuocModal
from './ThuocModal';

import ThuocHistory
from './ThuocHistory';

const { Title } = Typography;

const DrugInventory = () => {

    // ======================================================
    // STATE
    // ======================================================

    const [dataSource, setDataSource] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    const [isModalVisible, setIsModalVisible] =
        useState(false);

    const [selectedItem, setSelectedItem] =
        useState(null);

    const [refreshHistory, setRefreshHistory] =
        useState(0);

    // ======================================================
    // FETCH DATA
    // ======================================================

    const fetchThuoc = async (
        keyword = ''
    ) => {

        setLoading(true);

        try {

            const path = keyword
                ? `thuoc?search=${keyword}`
                : 'thuoc';

            const data =
                await getAll(path);

            setDataSource(

                Array.isArray(data)

                    ? data

                    : data.data || []

            );

        } catch (err) {

            console.log(err);

            message.error(
                "Không thể tải danh sách thuốc!"
            );

        } finally {

            setLoading(false);

        }

    };

    // ======================================================
    // LOAD
    // ======================================================

    useEffect(() => {

        fetchThuoc();

    }, []);

    // ======================================================
    // OPEN MODAL
    // ======================================================

    const handleOpenModal = (
        record = null
    ) => {

        setSelectedItem(record);

        setIsModalVisible(true);

    };

    // ======================================================
    // SAVE
    // ======================================================

    const handleSave = async (
        values
    ) => {

        try {

            // ==============================================
            // IMPORT
            // ==============================================

            if (
                values.type === 'import'
            ) {

                await create(

                    `nhap-thuoc/${values.thuoc_id}`,

                    values
                );

                message.success(
                    "Nhập tồn thành công!"
                );

                setRefreshHistory(
                    prev => prev + 1
                );

            }

            // ==============================================
            // EDIT
            // ==============================================

            else if (
                selectedItem
            ) {

                await update(

                    "thuoc",

                    selectedItem.id,

                    values
                );

                message.success(
                    "Cập nhật thuốc thành công!"
                );

            }

            // ==============================================
            // CREATE
            // ==============================================

            else {

                await create(
                    "thuoc",
                    values
                );

                message.success(
                    "Thêm thuốc thành công!"
                );

            }

            setIsModalVisible(false);

            fetchThuoc();

        } catch (err) {

            console.log(err);

            message.error(
                "Lỗi khi lưu dữ liệu!"
            );

        }

    };

    // ======================================================
    // TABS
    // ======================================================

    const tabItems = [

        {
            key: '1',

            label:
                '💊 Quản lý kho thuốc',

            children: (

                <>

                    <Card

                        size="small"

                        title={

                            <span
                                style={{
                                    color:
                                    '#1677ff'
                                }}
                            >

                                💉 Kho thuốc

                            </span>
                        }

                        style={{

                            marginBottom:
                            '20px',

                            border:
                            '1px solid #91caff',

                            backgroundColor:
                            '#e6f4ff',

                            borderRadius:
                            '16px'
                        }}
                    >

                        <p
                            style={{
                                marginBottom: 0
                            }}
                        >

                            Có thể thêm thuốc mới
                            hoặc nhập tồn thuốc
                            đã có trong kho.

                        </p>

                    </Card>

                    {/* =========================
                        FILTER
                    ========================= */}

                    <ThuocFilter

                        onSearch={
                            fetchThuoc
                        }

                        onAddNew={() =>
                            handleOpenModal()
                        }

                    />

                    {/* =========================
                        TABLE
                    ========================= */}

                    <ThuocTable

                        dataSource={
                            Array.isArray(
                                dataSource
                            )
                                ? dataSource
                                : []
                        }

                        loading={
                            loading
                        }

                        onEdit={(record) =>
                            handleOpenModal(
                                record
                            )
                        }

                    />

                </>
            ),
        },

        // ==================================================
        // TAB NHẬT KÝ
        // ==================================================

        {
            key: '2',

            label:
                '📜 Lịch sử nhập xuất',

            children: (

                <ThuocHistory
                    key={refreshHistory}
                />

            ),
        },
        {
            key: '3',
            label: 'Kê đơn lẻ',
            children:(
                <ThuocExport
                    reloadThuoc={fetchThuoc}
                />
            )
        }
    ];

    return (

        <div
            style={{
                padding: '20px'
            }}
        >

            <div
                className="
                    flex
                    justify-between
                    items-center
                    mb-6
                "
            >

                <Title level={3}>

                    QUẢN LÝ KHO THUỐC

                </Title>

            </div>

            <Tabs

                defaultActiveKey="1"

                items={tabItems}

            />

            {/* ==================================================
                MODAL
            ================================================== */}

            <ThuocModal

                visible={
                    isModalVisible
                }

                item={
                    selectedItem
                }

                thuocList={
                    dataSource
                }

                onCancel={() =>
                    setIsModalVisible(false)
                }

                onSave={
                    handleSave
                }

            />

        </div>
    );
};

export default DrugInventory;