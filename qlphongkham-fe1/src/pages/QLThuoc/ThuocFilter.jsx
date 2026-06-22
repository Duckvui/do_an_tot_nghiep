import React from 'react';
import { Input, Button, Row, Col } from 'antd';
// XÓA SearchOutlined ở đây
import { PlusOutlined } from '@ant-design/icons'; 
import AppButton from "../../components/common/AppButton";
const { Search } = Input;

const ThuocFilter = ({ onSearch, onAddNew }) => {
    return (
        <Row gutter={16} style={{ marginBottom: '20px' }}>
            <Col span={18}>
                <Search
                    placeholder="Tìm tên thuốc..."
                    allowClear
                    enterButton="Tìm kiếm" 
                    size="large"
                    onSearch={onSearch}
                    onChange={(e) => {
                        if (e.target.value === '') onSearch('');
                    }}
                />
            </Col>
            <Col span={6} style={{ textAlign: 'right' }}>
                <AppButton
                    icon={<PlusOutlined />}
                    onClick={onAddNew}
                >
                    Thêm Thuốc Mới
                </AppButton>
            </Col>
        </Row>
    );
};

export default ThuocFilter;