import React, {
    useState,
    useEffect
} from 'react';

import {
    Typography,
    message,
    Card,
    Tabs,
    Badge
} from 'antd';

import {
    getAll,
    create,
    update,
    remove
} from '../../services/api';

import VatTuTable
from './VatTuTable';

import VatTuFilter
from './VatTuFilter';

import VatTuModal
from './VatTuModal';

import XuatVatTuForm
from './XuatVatTuForm';

import VatTuHistory
from './VatTuHistory';

const { Title } = Typography;

const VatTuInventory = () => {

    // ======================================================
    // STATE
    // ======================================================

    const [dataSource, setDataSource] =
        useState([]);

    const [phongs, setPhongs] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    const [isModalVisible, setIsModalVisible] =
        useState(false);

    const [selectedItem, setSelectedItem] =
        useState(null);

    const [refreshHistory, setRefreshHistory] =
        useState(0);

    const [trashData, setTrashData] =
        useState([]);

    // ======================================================
    // FETCH DATA
    // ======================================================

    const fetchAllData = async (
        keyword = ''
    ) => {

        setLoading(true);

        try {

            const path = keyword
                ? `vat-tu?search=${keyword}`
                : 'vat-tu';

            const [
                resVatTu,
                resPhong,
                resTrash
            ] = await Promise.all([

                getAll(path),

                getAll('phong-kham'),

                getAll('vat-tu-trash')
            ]);

            setDataSource(
                resVatTu
            );

            setPhongs(
                resPhong
            );

            setTrashData(
                resTrash
            );

        } catch (err) {

            message.error(
                "Không thể tải dữ liệu!"
            );

            console.error(err);

        } finally {

            setLoading(false);
        }
    };

    // ======================================================
    // LOAD
    // ======================================================

    useEffect(() => {

        fetchAllData();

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

            // =========================
            // UPDATE
            // =========================

            if (selectedItem) {

                await update(

                    "vat-tu",

                    selectedItem.id,

                    values
                );

                message.success(
                    "Cập nhật vật tư thành công!"
                );
            }

            // =========================
            // NHẬP THÊM TỒN
            // =========================

            else if (
                values.loai_nhap === 'ton'
            ) {

                await create(

                    "vat-tu-nhap",

                    {

                        vat_tu_id:
                        values.vat_tu_id,

                        so_luong_nhap:
                        values.so_luong_ton,

                        gia_nhap:
                        values.gia_von_nhap,

                        ghi_chu:
                        values.ghi_chu
                    }
                );

                message.success(
                    "Nhập tồn kho thành công!"
                );
            }

            // =========================
            // THÊM MỚI
            // =========================

            else {

                await create(
                    "vat-tu",
                    values
                );

                message.success(
                    "Thêm vật tư mới thành công!"
                );
            }

            setIsModalVisible(false);

            fetchAllData();

        } catch (err) {

            message.error(
                "Lỗi khi lưu dữ liệu!"
            );

            console.error(err);
        }
    };

    // ======================================================
    // EXPORT SUCCESS
    // ======================================================

    const handleExportSuccess = () => {

        fetchAllData();

        setRefreshHistory(
            prev => prev + 1
        );
    };

    // ======================================================
    // NGỪNG SỬ DỤNG
    // ======================================================

    const handleDisable = async (
        id
    ) => {

        try {

            await remove(
                "vat-tu",
                id
            );

            message.success(
                "Đã ngừng sử dụng"
            );

            fetchAllData();

        } catch (err) {

            message.error(
                "Có lỗi xảy ra"
            );

            console.error(err);
        }
    };

    // ======================================================
    // KHÔI PHỤC
    // ======================================================

    const handleRestore = async (
        id
    ) => {

        try {

            await update(
                "vat-tu/restore",
                id,
                {}
            );

            message.success(
                "Đã khôi phục vật tư"
            );

            fetchAllData();

        } catch (err) {

            message.error(
                "Khôi phục thất bại"
            );

            console.error(err);
        }
    };

    // ======================================================
    // TABS
    // ======================================================

    const tabItems = [

        {
            key: '1',

            label:
                '📦 Quản lý tồn kho',

            children: (

                <>

                    <Card

                        size="small"

                        title={

                            <span
                                style={{
                                    color:
                                    '#cf1322'
                                }}
                            >

                                🚀 Xuất kho cho phòng

                            </span>
                        }

                        style={{

                            marginBottom:
                            '20px',

                            border:
                            '1px solid #ffa39e',

                            backgroundColor:
                            '#fff1f0',

                            borderRadius:
                            '16px'
                        }}
                    >

                        <XuatVatTuForm

                            vatTus={
                                dataSource
                            }

                            phongs={
                                phongs
                            }

                            onRefresh={
                                handleExportSuccess
                            }
                        />

                    </Card>

                    <VatTuFilter

                        onSearch={
                            fetchAllData
                        }

                        onAddNew={() =>
                            handleOpenModal()
                        }
                    />

                    <VatTuTable

                        dataSource={
                            dataSource
                        }

                        loading={
                            loading
                        }

                        onEdit={
                            handleOpenModal
                        }

                        onDisable={
                            handleDisable
                        }
                    />

                </>
            ),
        },

        {
            key: '2',

            label:
                '📜 Nhật ký xuất kho',

            children:

                <VatTuHistory
                    key={refreshHistory}
                />,
        },

        {
            key: '3',

            label: (

                <Badge
                    count={
                        trashData.length
                    }
                    offset={[10, 0]}
                >

                    🗑️ Thùng rác

                </Badge>
            ),

            children: (

                <div
                    className="
                        grid
                        gap-4
                    "
                >

                    {

                        trashData.map(
                            (item) => (

                            <Card

                                key={item.id}

                                className="
                                    rounded-2xl
                                    shadow-sm
                                "
                            >

                                <div
                                    className="
                                        flex
                                        justify-between
                                        items-center
                                    "
                                >

                                    <div>

                                        <h3
                                            className="
                                                text-lg
                                                font-semibold
                                                text-slate-700
                                            "
                                        >

                                            {
                                                item.ten_vat_tu
                                            }

                                        </h3>

                                        <p
                                            className="
                                                text-slate-500
                                                mb-1
                                            "
                                        >

                                            Đơn vị:
                                            {
                                                item.don_vi_tinh
                                            }

                                        </p>

                                        <p
                                            className="
                                                text-slate-500
                                            "
                                        >

                                            Tồn kho:
                                            {
                                                item.so_luong_ton
                                            }

                                        </p>

                                    </div>

                                    <button

                                        onClick={() =>
                                            handleRestore(
                                                item.id
                                            )
                                        }

                                        className="
                                            px-5
                                            py-2
                                            rounded-xl
                                            bg-emerald-500
                                            hover:bg-emerald-600
                                            text-white
                                            font-medium
                                            border-0
                                            transition-all
                                        "
                                    >

                                        Khôi phục

                                    </button>

                                </div>

                            </Card>
                        ))
                    }

                </div>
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


                    QUẢN LÝ VẬT TƯ

                </Title>

            </div>

            <Tabs

                defaultActiveKey="1"

                items={tabItems}
            />

            {/* ==================================================
                MODAL
            ================================================== */}

            <VatTuModal

                visible={
                    isModalVisible
                }

                item={
                    selectedItem
                }

                dataSource={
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

export default VatTuInventory;