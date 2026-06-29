export default function Contact() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-6">

        <div
          className="
            bg-blue-600
            rounded-3xl
            p-10
            text-white
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-6
          "
        >

          <div>
            <h2 className="text-3xl font-bold">
              Cần tư vấn nha khoa?
            </h2>

            <p className="mt-2 text-blue-100">
              Liên hệ ngay với đội ngũ bác sĩ của chúng tôi.
            </p>
          </div>

          <div className="flex gap-4">

            <button
              className="
                bg-white
                text-blue-600
                px-6
                py-3
                rounded-xl
                font-semibold
              "
            >
              1900 1234
            </button>

            <button
              className="
                bg-black
                text-white
                px-6
                py-3
                rounded-xl
                font-semibold
              "
            >
              Đặt lịch
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}