import { Table } from "antd";

export default function AppTable({
    columns,
    data,
    loading = false,
    pageSize = 10
}) {
    return (
        <Table
            bordered
            rowKey="id"
            columns={columns}
            dataSource={data}
            loading={loading}
            pagination={{
                pageSize,
                showSizeChanger: true
            }}
        />
    );
}