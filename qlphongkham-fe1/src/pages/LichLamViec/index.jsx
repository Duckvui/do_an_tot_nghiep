
import React, {
  useEffect,
  useState
} from "react";

import { getAll } from "../../services/api";

const LichLamViec = () => {

  const [loading, setLoading] =
    useState(true);

  const [lichLamViec, setLichLamViec] =
    useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // =========================
  // LOAD DATA
  // =========================

  useEffect(() => {

    fetchLich();

  }, []);

  const fetchLich = async () => {

    try {

      setLoading(true);

      const data = await getAll(
        `/lich-lam-viec/tai-khoan/${user.id}`
      );

      setLichLamViec(data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  // =========================
  // FORMAT DATE
  // =========================

  const formatDate = (date) => {

    return new Date(date)
      .toLocaleDateString("vi-VN");

  };

  return (

    <div className="
      min-h-screen
      bg-gradient-to-br
      from-blue-50
      via-white
      to-cyan-50
      p-6
    ">

      {/* HEADER */}

      <div className="
        flex
        items-center
        justify-between
        mb-6
      ">

        <div>

          <h1 className="
            text-3xl
            font-bold
            text-slate-800
          ">

            Lịch làm việc

          </h1>

          <p className="
            text-slate-500
            mt-1
          ">

            Theo dõi ca làm việc của bạn

          </p>

        </div>

        <div className="
          bg-white
          shadow-lg
          rounded-2xl
          px-5
          py-3
          border
        ">

          <div className="
            text-sm
            text-slate-500
          ">
            Tổng lịch
          </div>

          <div className="
            text-2xl
            font-bold
            text-blue-600
          ">
            {lichLamViec.length}
          </div>

        </div>

      </div>

      {/* CARD */}

      <div className="
        bg-white
        rounded-3xl
        shadow-xl
        border
        overflow-hidden
      ">

        {/* TABLE HEADER */}

        <div className="
          bg-gradient-to-r
          from-blue-600
          to-cyan-500
          px-6
          py-4
        ">

          <h2 className="
            text-white
            text-lg
            font-semibold
            flex
            items-center
            gap-2
          ">

            <i className="
              bi bi-calendar-event
            "></i>

            Danh sách lịch làm việc

          </h2>

        </div>

        {/* CONTENT */}

        <div className="p-5">

          {
            loading ? (

              <div className="
                flex
                justify-center
                items-center
                py-20
              ">

                <div className="
                  animate-spin
                  rounded-full
                  h-14
                  w-14
                  border-b-4
                  border-blue-600
                "></div>

              </div>

            ) : lichLamViec.length === 0 ? (

              <div className="
                text-center
                py-16
              ">

                <div className="
                  text-6xl
                  mb-4
                ">
                  📅
                </div>

                <h3 className="
                  text-xl
                  font-semibold
                  text-slate-700
                ">

                  Không có lịch làm việc

                </h3>

                <p className="
                  text-slate-500
                  mt-2
                ">

                  Hiện tại chưa có ca làm nào

                </p>

              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="
                  w-full
                  border-separate
                  border-spacing-y-3
                ">

                  <thead>

                    <tr>

                      <th className="
                        text-left
                        text-slate-500
                        font-semibold
                        px-4
                      ">
                        Ngày làm
                      </th>

                      <th className="
                        text-left
                        text-slate-500
                        font-semibold
                        px-4
                      ">
                        Ca làm
                      </th>

                      <th className="
                        text-left
                        text-slate-500
                        font-semibold
                        px-4
                      ">
                        Phòng
                      </th>

                      <th className="
                        text-left
                        text-slate-500
                        font-semibold
                        px-4
                      ">
                        Trạng thái
                      </th>

                      <th className="
                        text-left
                        text-slate-500
                        font-semibold
                        px-4
                      ">
                        Ghi chú
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {
                      lichLamViec.map((item) => (

                        <tr
                          key={item.id}
                          className="
                            bg-slate-50
                            hover:bg-blue-50
                            transition
                            rounded-2xl
                            shadow-sm
                          "
                        >

                          <td className="
                            px-4
                            py-4
                            font-semibold
                            text-slate-700
                          ">

                            {formatDate(item.ngay_lam)}

                          </td>

                          <td className="
                            px-4
                            py-4
                          ">

                            <div className="
                              inline-flex
                              items-center
                              gap-2
                              bg-blue-100
                              text-blue-700
                              px-4
                              py-2
                              rounded-xl
                              font-medium
                            ">

                              <i className="
                                bi bi-clock
                              "></i>

                              {
                                item.ca_lam_viec
                                  ?.ten_ca || "---"
                              }

                            </div>

                          </td>

                          <td className="
                            px-4
                            py-4
                          ">

                            <div className="
                              inline-flex
                              items-center
                              gap-2
                              bg-cyan-100
                              text-cyan-700
                              px-4
                              py-2
                              rounded-xl
                              font-medium
                            ">

                              <i className="
                                bi bi-hospital
                              "></i>

                              {
                                item.phong
                                  ?.ten_phong || "---"
                              }

                            </div>

                          </td>

                          <td className="
                            px-4
                            py-4
                          ">

                            <span className="
                              bg-green-100
                              text-green-700
                              px-4
                              py-2
                              rounded-xl
                              font-semibold
                            ">

                              {item.trang_thai}

                            </span>

                          </td>

                          <td className="
                            px-4
                            py-4
                            text-slate-600
                          ">

                            {
                              item.ghi_chu || "---"
                            }

                          </td>

                        </tr>

                      ))
                    }

                  </tbody>

                </table>

              </div>

            )
          }

        </div>

      </div>

    </div>
  );
};

export default LichLamViec;
