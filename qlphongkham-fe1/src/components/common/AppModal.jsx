import { Modal } from "antd";

export default function AppModal({
    title,
    open,
    onOk,
    onCancel,
    children
}) {
    return (
        <Modal
            title={title}
            open={open}
            onOk={onOk}
            onCancel={onCancel}
        >
            {children}
        </Modal>
    );
}