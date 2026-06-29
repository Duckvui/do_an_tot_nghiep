import { useEffect, useState } from "react";
import { getDoctors } from "../../services/publicService";

export default function Doctors() {

  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {

      const data = await getDoctors();

      console.log(data);

      setDoctors(data);

    } catch (error) {

      console.error(error);

    }
  };

  return (
    <section
      id="doctors"
      className="py-20"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Đội ngũ bác sĩ
        </h2>

        <div className="grid md:grid-cols-4 gap-6 mt-12">

          {doctors.map((doctor) => (

            <div
              key={doctor.id}
              className="
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-sm
              "
            >

              <img
                src={
                  doctor.avatar ||
                  "https://i.pravatar.cc/300"
                }
                alt={doctor.ho_ten}
                className="
                  w-full
                  h-64
                  object-cover
                "
              />

              <div className="p-5">

                <h3 className="font-bold text-lg">
                  {doctor.ho_ten}
                </h3>

                <p className="text-blue-600 mt-1">
                  {doctor.chuyen_mon}
                </p>

                <p className="text-gray-500 text-sm mt-2">
                  {doctor.kinh_nghiem}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}