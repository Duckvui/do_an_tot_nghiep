import React, { useEffect, useState } from 'react';

import {
    Modal,
    Form,
    Select,
    DatePicker,
    Input,
    Button,
    message,
    Row,
    Typography
} from 'antd';

import dayjs from 'dayjs';

import {
    getAll,
    create,
    update
} from '../../services/api';

const { TextArea } = Input;
const { Option } = Select;
const {Title} = Typography; 
const AddBookingModal = ({
    open,
    onClose,
    editingData = null,
    onSuccess
}) => {

    const [form] = Form.useForm();

    const [loading, setLoading] = useState(false);

    const [bacSi, setBacSi] = useState([]);

    const [dichVu, setDichVu] = useState([]);

    const [benhNhan, setBenhNhan] = useState([]);

    const timeSlots = [
        '07:30:00',
        '08:00:00',
        '08:30:00',
        '09:00:00',
        '09:30:00',
        '10:00:00',
        '10:30:00',
        '11:00:00',
        '13:30:00',
        '14:00:00',
        '14:30:00',
        '15:00:00',
        '15:30:00',
        '16:00:00',
        '16:30:00',
        '17:00:00'
    ];

    useEffect(() => {

        fetchData();

    }, []);

    useEffect(() => {

        if (editingData) {

            form.setFieldsValue({
                ...editingData,
                ngay_hen: dayjs(editingData.ngay_hen)
            });

        } else {

            form.resetFields();
        }

    }, [editingData]);

    const fetchData = async () => {

        try {

            const [
                resBS,
                resDV,
                resBN
            ] = await Promise.all([
                getAll('public/bac-si'),
                getAll('public/dich-vu'),
                getAll('benhnhan')
            ]);

            setBacSi(
                Array.isArray(resBS)
                    ? resBS
                    : resBS?.data || []
            );

            setDichVu(
                Array.isArray(resDV)
                    ? resDV
                    : resDV?.data || []
            );

            setBenhNhan(
                Array.isArray(resBN)
                    ? resBN
                    : resBN?.data || []
            );

        } catch (err) {

            console.log(err);

            message.error(
                'Không tải được dữ liệu'
            );
        }
    };

    const handleSubmit = async (values) => {

        setLoading(true);

        try {

            const submitData = {
                ...values,

                ngay_hen:
                    values.ngay_hen.format(
                        'YYYY-MM-DD'
                    ),

                tinh_trang:
                    values.tinh_trang ||
                    'cho_xac_nhan'
            };

            if (editingData) {

                await update(
                    'manage/dat-lich',
                    editingData.id,
                    submitData
                );

                message.success(
                    'Cập nhật lịch hẹn thành công'
                );

            } else {

                await create(
                    'public/dat-lich',
                    submitData
                );

                message.success(
                    'Thêm lịch hẹn thành công'
                );
            }

            form.resetFields();

            onSuccess?.();

            onClose();

        } catch (err) {

            console.log(err);

            message.error(
                err?.message ||
                'Thao tác thất bại'
            );

        } finally {

            setLoading(false);
        }
    };

    return (

        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            width={800}
            title={
                editingData
                    ? 'Cập nhật lịch hẹn'
                    : 'Thêm lịch hẹn'
            }
        >

            <Form
                layout="vertical"
                form={form}
                onFinish={handleSubmit}
            >

                <div className="grid grid-cols-2 gap-4">

                    {/* BỆNH NHÂN */}

                    <Form.Item
                        label="Bệnh nhân"
                        name="benh_nhan_id"
                        rules={[
                            {
                                required: true,
                                message:
                                    'Vui lòng chọn bệnh nhân'
                            }
                        ]}
                    >

                        <Select
                            showSearch
                            placeholder="Chọn bệnh nhân"
                            optionFilterProp="children"
                        >

                            {
                                benhNhan.map((item) => (

                                    <Option
                                        key={item.id}
                                        value={item.id}
                                    >
                                        {item.username}
                                    </Option>
                                ))
                            }

                        </Select>

                    </Form.Item>

                    {/* BÁC SĨ */}

                    <Form.Item
                        label="Bác sĩ"
                        name="bac_si_id"
                        rules={[
                            {
                                required: true,
                                message:
                                    'Vui lòng chọn bác sĩ'
                            }
                        ]}
                    >

                        <Select
                            placeholder="Chọn bác sĩ"
                        >

                            {
                                bacSi.map((item) => (

                                    <Option
                                        key={item.id}
                                        value={item.id}
                                    >
                                        BS.
                                        {' '}
                                        {item.ho_ten}
                                    </Option>
                                ))
                            }

                        </Select>

                    </Form.Item>

                    {/* DỊCH VỤ */}

                    <Form.Item
                        label="Dịch vụ"
                        name="dich_vu_id"
                        rules={[
                            {
                                required: true,
                                message:
                                    'Vui lòng chọn dịch vụ'
                            }
                        ]}
                    >

                        <Select
                            placeholder="Chọn dịch vụ"
                        >

                            {
                                dichVu.map((item) => (

                                    <Option
                                        key={item.id}
                                        value={item.id}
                                    >
                                        {item.ten_dich_vu}
                                    </Option>
                                ))
                            }

                        </Select>

                    </Form.Item>

                    {/* NGÀY HẸN */}

                    <Form.Item
                        label="Ngày hẹn"
                        name="ngay_hen"
                        rules={[
                            {
                                required: true,
                                message:
                                    'Vui lòng chọn ngày hẹn'
                            }
                        ]}
                    >

                        <DatePicker
                            className="w-full"
                            format="DD/MM/YYYY"
                        />

                    </Form.Item>

                    {/* GIỜ HẸN */}

                    <Form.Item
                        label="Giờ hẹn"
                        name="gio_hen"
                        rules={[
                            {
                                required: true,
                                message:
                                    'Vui lòng chọn giờ hẹn'
                            }
                        ]}
                    >

                        <Select
                            placeholder="Chọn giờ khám"
                        >

                            {
                                timeSlots.map((time) => (

                                    <Option
                                        key={time}
                                        value={time}
                                    >
                                        {time}
                                    </Option>
                                ))
                            }

                        </Select>

                    </Form.Item>

                    {/* TRẠNG THÁI */}

                    <Form.Item
                        label="Trạng thái"
                        name="tinh_trang"
                    >

                        <Select>

                            <Option value="cho_xac_nhan">
                                Chờ xác nhận
                            </Option>

                            <Option value="da_den">
                                Đã đến
                            </Option>

                            <Option value="dang_kham">
                                Đang khám
                            </Option>

                            <Option value="hoan_thanh">
                                Hoàn thành
                            </Option>

                            <Option value="huy">
                                Đã hủy
                            </Option>

                        </Select>

                    </Form.Item>

                    {/* GHI CHÚ */}

                    <Form.Item
                        label="Ghi chú"
                        name="ghi_chu"
                        className="col-span-2"
                    >

                        <TextArea
                            rows={4}
                            placeholder="Nhập ghi chú..."
                        />

                    </Form.Item>

                </div>

                <div className="flex justify-end gap-3 mt-4">

                    <Button
                        onClick={onClose}
                    >
                        Hủy
                    </Button>

                    <Button
                        type="primary"
                        htmlType="submit"
                        loading={loading}
                    >
                        {
                            editingData
                                ? 'Cập nhật'
                                : 'Thêm lịch hẹn'
                        }
                    </Button>

                </div>

            </Form>

        </Modal>
    );
};

export default AddBookingModal;