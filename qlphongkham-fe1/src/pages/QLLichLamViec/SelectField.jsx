import React from "react";

import { Select } from "antd";

export default function SelectField({
  label,
  options = [],
  placeholder,
  onChange,
  value,
  mode,
  loading = false,
  allowClear = true,
  disabled = false,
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

      {/* SELECT */}
      <Select
        size="large"
        className="w-100"

        mode={mode}

        value={value}

        onChange={onChange}

        options={options}

        loading={loading}

        allowClear={allowClear}

        disabled={disabled}

        placeholder={
          placeholder ||
          `Chọn ${label?.toLowerCase()}`
        }

        showSearch

        optionFilterProp="label"

        filterOption={(
          input,
          option
        ) =>
          (option?.label ?? "")
            .toLowerCase()
            .includes(
              input.toLowerCase()
            )
        }
      />
    </div>
  );
}