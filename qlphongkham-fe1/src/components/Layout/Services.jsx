import { useEffect, useState } from "react";
import { getServices } from "../../services/publicService";
import { Link } from "react-router-dom";
export default function Services() {

  const [services, setServices] = useState([]);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {

      const data = await getServices();

      console.log("Dịch vụ:", data);

      setServices(data);

    } catch (error) {

      console.error(error);

    }
  };

  return (
    <section
      id="services"
      className="bg-gray-50 py-20"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Dịch vụ nổi bật
        </h2>

        <div className="grid md:grid-cols-4 gap-6 mt-12">

          {services.map((service) => (

            <div
              key={service.id}
              className="
                bg-white
                p-6
                rounded-3xl
                shadow-sm
                hover:shadow-lg
                transition
              "
            >

              <h3 className="font-semibold text-xl">
                {service.ten_dich_vu}
              </h3>

              <p className="text-gray-500 mt-2">
                {service.mo_ta}
              </p>

              <p className="mt-4 text-blue-600 font-bold text-lg">
                {Number(service.gia).toLocaleString()} đ
              </p>

              <Link to={`/dat-lich?dichVu=${service.id}`}>
                <img
                  src={service.anh_dich_vu?.[0]?.hinh_anh}
                  alt={service.ten_dich_vu}
                  style={{
                    width: "100%",
                    height: 250,
                    objectFit: "cover",
                    cursor: "pointer",
                    borderRadius: 12,
                  }}
                />
              </Link>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}