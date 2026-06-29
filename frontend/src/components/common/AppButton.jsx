// AppButton.jsx

import { Button } from "antd";

export default function AppButton({
    children,
    type = "primary",
    size = "middle",
    ...props
}) {
    return (
        <Button
            type={type}
            size={size}
            {...props}
        >
            {children}
        </Button>
    );
}