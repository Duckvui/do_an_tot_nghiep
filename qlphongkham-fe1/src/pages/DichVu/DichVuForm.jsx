import { useState } from "react";
import { create } from "../../services/api";
import { message } from "antd";

export function DichVuForm({
  editing,
  onClose,
  onSuccess
}) {

  const [loading, setLoading] =
    useState(false);

  const [files, setFiles] =
    useState(null);

  const [formData, setFormData] =
    useState({
      ten_dich_vu:
        editing?.ten_dich_vu || "",
      loai:
        editing?.loai ||
        "Khám tổng quát",
      gia:
        editing?.gia || "",
      mo_ta:
        editing?.mo_ta || "",
    });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e
  ) => {

    e.preventDefault();

    setLoading(true);

    const data =
      new FormData();

    data.append(
      "ten_dich_vu",
      formData.ten_dich_vu
    );

    data.append(
      "loai",
      formData.loai
    );

    data.append(
      "gia",
      formData.gia
    );

    data.append(
      "mo_ta",
      formData.mo_ta || ""
    );

    if (files) {

      for (
        let i = 0;
        i < files.length;
        i++
      ) {

        data.append(
          "images[]",
          files[i]
        );
      }
    }

    try {

      if (editing) {

        data.append(
          "_method",
          "PUT"
        );

        await create(
          `/dich-vu/${editing.id}`,
          data
        );

        message.success(
          "Cập nhật dịch vụ thành công!"
        );

      } else {

        await create(
          "/dich-vu",
          data
        );

        message.success(
          "Thêm dịch vụ thành công!"
        );
      }

      onSuccess();

      onClose();

    } catch (err) {

      console.log(err);

      message.error(
        err.message ||
        "Có lỗi xảy ra"
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">

      <div className="bg-white rounded-2xl w-full max-w-xl p-6 shadow-xl">

        <div className="flex items-center justify-between mb-6 pb-4 border-b">

          <h2 className="text-xl font-bold">

            {editing
              ? "Cập nhật dịch vụ"
              : "Thêm dịch vụ mới"}

          </h2>

          <button
            onClick={onClose}
            className="text-xl"
          >
            ✕
          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <div>

            <label>
              Tên dịch vụ
            </label>

            <input
              type="text"
              name="ten_dich_vu"
              value={
                formData.ten_dich_vu
              }
              onChange={
                handleChange
              }
              className="w-full border rounded-xl px-4 py-2"
              required
            />

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div>

              <label>
                Loại dịch vụ
              </label>

              <select
                name="loai"
                value={
                  formData.loai
                }
                onChange={
                  handleChange
                }
                className="w-full border rounded-xl px-4 py-2"
              >

                <option value="Khám tổng quát">
                  Khám tổng quát
                </option>

                <option value="Điều trị">
                  Điều trị
                </option>

                <option value="Thẩm mỹ">
                  Thẩm mỹ
                </option>

              </select>

            </div>

            <div>

              <label>
                Giá
              </label>

              <input
                type="number"
                name="gia"
                value={
                  formData.gia
                }
                onChange={
                  handleChange
                }
                className="w-full border rounded-xl px-4 py-2"
                required
              />

            </div>

          </div>

          <div>

            <label>
              Mô tả
            </label>

            <textarea
              name="mo_ta"
              value={
                formData.mo_ta
              }
              onChange={
                handleChange
              }
              className="w-full border rounded-xl px-4 py-2"
            />

          </div>

          <div>

            <label>
              Hình ảnh hiện tại
            </label>

            {editing?.anh_dich_vu
              ?.length > 0 && (

              <div className="flex gap-2 flex-wrap mb-3">

                {editing.anh_dich_vu.map(
                  (
                    img,
                    index
                  ) => (

                    <img
                      key={index}
                      src={`http://localhost:8000${img.hinh_anh}`}
                      alt=""
                      className="w-16 h-16 rounded-lg object-cover border"
                    />

                  )
                )}

              </div>

            )}

            <input
              type="file"
              multiple
              onChange={(e) =>
                setFiles(
                  e.target.files
                )
              }
            />

          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-slate-100 rounded-xl"
            >
              Hủy
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-blue-600 text-white rounded-xl"
            >

              {loading
                ? "Đang xử lý..."
                : "Lưu dữ liệu"}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}