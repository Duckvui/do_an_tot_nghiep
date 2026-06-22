
import React, {
  useState,
  useEffect
} from 'react';
import {
    Typography,
    message,
    Card,
    Table,
    Button,
    Space,
    Modal,
    Input,
    Select,
    Tag
} from 'antd';
import { X } from 'lucide-react';

import {
  create
} from '../services/api';

export function ModalTaoPhieu({

  show,

  onClose,

  onRefresh,

  caId

}) {

  // ==========================================
  // STATE
  // ==========================================

  const [formData, setFormData] =
    useState({

      ca_id: caId,

      loai_phieu:
        'thu_ngoai',

      so_tien: '',

      ly_do: ''
    });

  // ==========================================
  // UPDATE CA ID
  // ==========================================

  useEffect(() => {

    setFormData((prev) => ({

      ...prev,

      ca_id: caId
    }));

  }, [caId]);

  // ==========================================
  // HANDLE CHANGE
  // ==========================================

  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target;

    setFormData((prev) => ({

      ...prev,

      [name]: value
    }));
  };

  // ==========================================
  // SUBMIT
  // ==========================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    console.log(
      'Dữ liệu gửi đi:',
      formData
    );

    try {

      const response =
        await create(

          '/phieu-thu-chi/tao-phieu',

          formData
        );

      console.log(
        'RESPONSE:',
        response
      );

      message.success(
        'Tạo phiếu thành công!'
      );

      // refresh data cha
      if (onRefresh) {

        onRefresh();
      }

      // close modal
      if (onClose) {

        onClose();
      }

      // reset form
      setFormData({

        ca_id: caId,

        loai_phieu:
          'thu_ngoai',

        so_tien: '',

        ly_do: ''
      });

    } catch (err) {

      console.log(
        'ERROR:',
        err
      );

      message.error(

        'Lỗi khi tạo phiếu: '

        +

        (
          err?.message
          || 'Unknown error'
        )
      );
    }
  };

  // ==========================================
  // HIDE
  // ==========================================

  if (!show) return null;

  // ==========================================
  // RENDER
  // ==========================================

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">

        {/* ================================= */}
        {/* HEADER */}
        {/* ================================= */}

        <div className="flex items-center justify-between px-6 py-5 border-b">

          <h2 className="text-2xl font-bold text-slate-800">

            Tạo Phiếu Thu / Chi

          </h2>

          <button

            onClick={onClose}

            className="p-2 rounded-full hover:bg-slate-100 transition"
          >

            <X size={22} />

          </button>

        </div>

        {/* ================================= */}
        {/* BODY */}
        {/* ================================= */}

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-5"
        >

          {/* LOẠI PHIẾU */}

          <div>

            <label className="block text-sm font-semibold text-slate-600 mb-2">

              Loại phiếu

            </label>

            <select

              name="loai_phieu"

              value={
                formData.loai_phieu
              }

              onChange={handleChange}

              className="w-full border border-slate-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            >

              <option value="thu_ngoai">

                Phiếu Thu Ngoài

              </option>

              <option value="chi_ngoai">

                Phiếu Chi Ngoài

              </option>

            </select>

          </div>

          {/* SỐ TIỀN */}

          <div>

            <label className="block text-sm font-semibold text-slate-600 mb-2">

              Số tiền

            </label>

            <input

              type="number"

              min="1000"

              required

              name="so_tien"

              value={
                formData.so_tien
              }

              onChange={handleChange}

              placeholder="Nhập số tiền"

              className="w-full border border-slate-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

          </div>

          {/* LÝ DO */}

          <div>

            <label className="block text-sm font-semibold text-slate-600 mb-2">

              Lý do

            </label>

            <textarea

              required

              rows="4"

              name="ly_do"

              value={
                formData.ly_do
              }

              onChange={handleChange}

              placeholder="Nhập lý do"

              className="w-full border border-slate-200 rounded-2xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-indigo-500"
            />

          </div>

          {/* BUTTON */}

          <button

            type="submit"

            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-2xl transition duration-200"
          >

            Lưu phiếu

          </button>

        </form>

      </div>

    </div>
  );
}