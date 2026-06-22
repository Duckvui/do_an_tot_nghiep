import React from 'react';
import { Input, Button, Space } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';

const VatTuFilter = ({ onSearch, onAddNew }) => (
    <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
        <Input 
            placeholder="Tìm tên vật tư..." 
            prefix={<SearchOutlined />} 
            style={{ width: 300 }} 
            onChange={(e) => onSearch(e.target.value)} 
            allowClear
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={onAddNew}>Thêm Vật Tư</Button>
    </div>
);

export default VatTuFilter;