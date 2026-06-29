import React from "react";

import {
  Input,
  InputNumber,
} from "antd";

export default function InputField({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  disabled = false,
  allowClear = true,
  rows = 4,
  min,
  max,
}) {

  return (

    <div>

      {/* LABEL */}
      {label && (

        <label
          className="fw-semibold mb-2 d-block"
        >

          {label}

        </label>
      )}

      {/* TEXTAREA */}
      {type === "textarea" && (

        <Input.TextArea
          rows={rows}
          value={value}
          onChange={onChange}
          disabled={disabled}
          allowClear={allowClear}
          placeholder={
            placeholder ||
            `Nhập ${label?.toLowerCase()}`
          }
        />
      )}

      {/* NUMBER */}
      {type === "number" && (

        <InputNumber
          size="large"
          className="w-100"

          value={value}

          onChange={onChange}

          disabled={disabled}

          min={min}

          max={max}

          placeholder={
            placeholder ||
            `Nhập ${label?.toLowerCase()}`
          }
        />
      )}

      {/* DEFAULT INPUT */}
      {type !== "textarea" &&
        type !== "number" && (

        <Input
          size="large"

          type={type}

          value={value}

          onChange={onChange}

          disabled={disabled}

          allowClear={allowClear}

          placeholder={
            placeholder ||
            `Nhập ${label?.toLowerCase()}`
          }
        />
      )}
    </div>
  );
}