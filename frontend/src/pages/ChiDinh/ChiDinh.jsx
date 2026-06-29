import React, {
    useState,
    useEffect
} from 'react';

import {
    Typography,
    message
} from 'antd';

import {
    getAll,
    updateDirect
} from '../../services/api';

import BoLocChiDinh from './BoLocChiDinh';
import TableChiDinh from './TableChiDinh';
import ModalChiDinh from './ModalChiDinh';

const { Title } = Typography;

const ChiDinh = () => {

    const [dataSource, setDataSource] = useState([]);

    const [loading, setLoading] = useState(false);

    const [isModalVisible, setIsModalVisible] = useState(false);

    const [selectedItem, setSelectedItem] = useState(null);

    const [statusStep, setStatusStep] = useState('waiting');

    /**
     * =========================
     * FETCH DATA
     * =========================
     */

    const fetchChiDinh = async () => {

        setLoading(true);

        try {

            const data =
                await getAll('chi-dinh');

            console.log(
                "Dữ liệu nhận được từ API:",
                data
            );

            setDataSource(data);

        } catch (err) {

            console.log(err);

            message.error(
                "Lỗi tải dữ liệu database!"
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        fetchChiDinh();

    }, []);

    /**
     * =========================
     * OPEN MODAL
     * =========================
     */

    const handleOpenModal = (record) => {

        setSelectedItem(record);

        setIsModalVisible(true);

        /**
         * CHECK:
         * CÓ DỊCH VỤ NÀO
         * ĐANG THỰC HIỆN KHÔNG
         */

        const isProcessing =

            record?.danh_sach?.some(

                item =>

                    item?.dich_vu?.some(

                        dv =>

                            dv.trang_thai ===
                            'dang_thuc_hien'
                    )
            );

        setStatusStep(

            isProcessing

                ? 'processing'

                : 'waiting'
        );
    };

    /**
     * =========================
     * TIẾP NHẬN TOÀN BỘ
     * =========================
     */

    const handleTiepNhan = async (
        serviceIds
    ) => {

        if (

            !serviceIds ||

            serviceIds.length === 0

        ) {

            return message.warning(
                "Không có dịch vụ!"
            );
        }

        try {

            /**
             * LOOP API
             */

            await Promise.all(

                serviceIds.map(id =>

                    updateDirect(
                        `chi-dinh/tiep-nhan/${id}`
                    )
                )
            );

            setStatusStep(
                'processing'
            );

            message.success(
                "Đã tiếp nhận toàn bộ!"
            );

            fetchChiDinh();

        } catch (err) {

            console.log(err);

            message.error(
                "Lỗi tiếp nhận!"
            );
        }
    };

    /**
     * =========================
     * HOÀN THÀNH TOÀN BỘ
     * =========================
     */

    const handleFinish = async (

        serviceIds,

        ghiChu

    ) => {

        if (

            !serviceIds ||

            serviceIds.length === 0

        ) {

            return message.warning(
                "Không có dịch vụ!"
            );
        }

        try {

            /**
             * LOOP API
             */

            await Promise.all(

                serviceIds.map(id =>

                    updateDirect(

                        `chi-dinh/hoan-thanh/${id}`,

                        {
                            ghi_chu: ghiChu
                        }
                    )
                )
            );

            setIsModalVisible(false);

            message.success(
                "Hoàn thành toàn bộ!"
            );

            fetchChiDinh();

        } catch (err) {

            console.log(err);

            message.error(
                "Lỗi lưu kết quả!"
            );
        }
    };

    return (

        <div className="p-5">

            <div className="mb-5">

                <Title level={3}>

                    PHÒNG THỰC HIỆN
                    PHẪU THUẬT / THỦ THUẬT

                </Title>

            </div>

            <BoLocChiDinh
                onSearch={fetchChiDinh}
            />

            <TableChiDinh

                dataSource={dataSource}

                loading={loading}

                onAction={handleOpenModal}
            />

            <ModalChiDinh

                visible={isModalVisible}

                item={selectedItem}

                status={statusStep}

                onCancel={() =>
                    setIsModalVisible(false)
                }

                onTiepNhan={
                    handleTiepNhan
                }

                onFinish={
                    handleFinish
                }
            />

        </div>
    );
};

export default ChiDinh;