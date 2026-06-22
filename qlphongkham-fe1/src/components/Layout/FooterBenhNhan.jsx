import {
  FacebookOutlined,
  LinkedinOutlined,
  YoutubeOutlined
} from "@ant-design/icons";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Logo */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                🦷
              </div>

              <h3 className="font-bold text-xl text-blue-600">
                Nha Khoa DV
              </h3>
            </div>

            <p className="text-gray-500 leading-7">
              Hệ thống nha khoa kỹ thuật cao tiêu chuẩn quốc tế,
              mang lại nụ cười rạng rỡ cho hàng triệu khách hàng Việt.
            </p>
          </div>

          {/* Dịch vụ */}
          <div>
            <h4 className="font-semibold text-lg mb-4">
              Dịch vụ chính
            </h4>

            <ul className="space-y-3 text-gray-500">
              <li>Bọc răng sứ</li>
              <li>Niềng răng</li>
              <li>Cấy ghép Implant</li>
              <li>Nhổ răng khôn</li>
            </ul>
          </div>

          {/* Chi nhánh */}
          <div>
            <h4 className="font-semibold text-lg mb-4">
              Chi nhánh
            </h4>

            <ul className="space-y-3 text-gray-500">
              <li>Quận 1, TP.HCM</li>
              <li>Quận 7, TP.HCM</li>
              <li>Quận Cầu Giấy, Hà Nội</li>
              <li>Quận Hải Châu, Đà Nẵng</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-lg mb-4">
              Kết nối với chúng tôi
            </h4>

            <div className="flex gap-5 text-xl text-gray-600">
              <FacebookOutlined className="cursor-pointer hover:text-blue-600" />
              <LinkedinOutlined className="cursor-pointer hover:text-blue-600" />
              <YoutubeOutlined className="cursor-pointer hover:text-red-600" />
            </div>
          </div>

        </div>

        <div className="border-t mt-12 pt-6 text-center text-gray-400 text-sm">
          © 2026 Nha Khoa DV. Tất cả quyền được bảo lưu.
        </div>

      </div>
    </footer>
  );
}