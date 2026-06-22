import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { useNavigate } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";

const images = [
  "https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/3779705/pexels-photo-3779705.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/6528908/pexels-photo-6528908.jpeg?auto=compress&cs=tinysrgb&w=1200",
];

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      className="max-w-7xl mx-auto px-6 py-16"
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT */}

        <div>

          <span className="inline-block bg-blue-50 text-blue-600 px-4 py-2 rounded-full font-medium">
            Nha khoa uy tín từ 2010
          </span>

          <h1 className="text-6xl font-bold leading-tight mt-8">
            Nụ cười khỏe đẹp
            <br />
            bắt đầu từ
            <span className="text-blue-600">
              {" "}Nha Khoa DV
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-500">
            Đặt lịch khám trực tuyến nhanh chóng,
            đội ngũ bác sĩ chuyên môn cao,
            thiết bị hiện đại và dịch vụ tận tâm.
          </p>

          <div className="flex gap-4 mt-8">

            <button
              onClick={() => navigate("/dat-lich")}
              className="
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-8
                py-4
                rounded-xl
                font-semibold
              "
            >
              Đặt lịch ngay
            </button>

            <button
              className="
                border
                border-gray-300
                px-8
                py-4
                rounded-xl
                font-semibold
              "
            >
              Xem dịch vụ
            </button>

          </div>

          <div className="flex gap-10 mt-10">

            <div>
              <h3 className="text-3xl font-bold text-blue-600">
                10+
              </h3>
              <p className="text-gray-500">
                Năm kinh nghiệm
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-blue-600">
                5000+
              </h3>
              <p className="text-gray-500">
                Khách hàng
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-blue-600">
                20+
              </h3>
              <p className="text-gray-500">
                Bác sĩ
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div>

          <Swiper
            modules={[
              Autoplay,
              Pagination
            ]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false
            }}
            pagination={{
              clickable: true
            }}
            loop
            className="
              h-[500px]
              rounded-3xl
              overflow-hidden
              shadow-xl
            "
          >

            {images.map((img, index) => (

              <SwiperSlide
                key={index}
              >
                <img
                  src={img}
                  alt={`slide-${index}`}
                  className="
                    w-full
                    h-[500px]
                    object-cover
                  "
                />
              </SwiperSlide>

            ))}

          </Swiper>

        </div>

      </div>
    </section>
  );
}