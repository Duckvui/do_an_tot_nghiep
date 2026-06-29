import React, { useEffect, useState } from "react";
import { getServices } from "../../services/publicService";
import { Link } from "react-router-dom";

/**
 * Luxe Services - Premium Service List Component (Updated)
 * 
 * Mã nguồn đã được tối ưu hóa với:
 * - Cấu trúc ServiceCard riêng biệt.
 * - Định dạng tiền tệ VND tự động.
 * - Hiệu ứng hover và badge trạng thái (Phổ biến, Mới, Đề xuất).
 * - Bố cục Grid linh hoạt (Responsive).
 */

const ServiceCard = ({ service }) => {
  // Định dạng giá tiền sang VND
  const formattedPrice = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(service.gia).replace('₫', 'đ');

  // Xác định nhãn (badge) dựa trên dữ liệu dịch vụ
  const getBadge = () => {
    if (service.is_popular) return { text: "Phổ biến", color: "bg-blue-600" };
    if (service.is_new) return { text: "Mới", color: "bg-emerald-600" };
    if (service.is_recommended) return { text: "Đề xuất", color: "bg-indigo-600" };
    return null;
  };

  const badge = getBadge();

  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 flex flex-col h-full">
      {/* Container Hình ảnh */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={service.anh_dich_vu?.[0]?.hinh_anh || "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop"}
          alt={service.ten_dich_vu}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {badge && (
          <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white ${badge.color}`}>
            {badge.text}
          </span>
        )}
      </div>

      {/* Nội dung */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
            {service.ten_dich_vu}
          </h3>
          <span className="text-blue-600 mt-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </span>
        </div>

        <p className="text-slate-500 text-sm line-clamp-2 mb-6 flex-grow">
          {service.mo_ta}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
          <p className="text-lg font-extrabold text-blue-600">
            {formattedPrice}
          </p>
          <Link 
            to={`/dat-lich?dichVu=${service.id}`}
            className="px-5 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-200"
          >
            Đặt ngay
          </Link>
        </div>
      </div>
    </div>
  );
};

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      const data = await getServices();
      setServices(data);
    } catch (error) {
      console.error("Lỗi khi tải dịch vụ:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="services" className="bg-slate-50 py-24 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Tiêu đề */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 relative inline-block">
            Dịch vụ nổi bật
            <span className="absolute -bottom-2 left-0 w-20 h-1.5 bg-blue-600 rounded-full"></span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Chúng tôi cung cấp những giải pháp cao cấp, được thiết kế riêng biệt để đáp ứng 
            mọi tiêu chuẩn khắt khe nhất của quý khách hàng.
          </p>
        </div>

        {/* Trạng thái Loading */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          /* Bố cục Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}

        {/* Phần kêu gọi hành động (CTA) */}
        <div className="mt-20 bg-blue-600 rounded-[2.5rem] p-12 text-center text-white shadow-2xl shadow-blue-200">
          <h3 className="text-3xl font-bold mb-4">Bạn chưa tìm thấy dịch vụ phù hợp?</h3>
          <p className="text-blue-100 mb-10 max-w-2xl mx-auto">
            Liên hệ với đội ngũ tư vấn của chúng tôi để được thiết kế gói giải pháp dành riêng cho nhu cầu của bạn.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-all shadow-lg">
              Liên hệ tư vấn
            </button>
            <button className="px-8 py-4 bg-blue-700 text-white font-bold rounded-2xl hover:bg-blue-800 transition-all border border-blue-500">
              Xem tất cả dịch vụ
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}