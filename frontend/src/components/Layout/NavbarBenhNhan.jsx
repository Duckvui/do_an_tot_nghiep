import { logout } from "../../services/logout";
import { Link, useNavigate } from "react-router-dom";
import { Dropdown } from "antd";
import { UserOutlined } from "@ant-design/icons";

export default function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
      window.location.reload();
    } catch (error) {
      window.alert(error.message || "Không thể đăng xuất. Vui lòng thử lại.");
    }
  };

  const items = [
    {
      key: "profile",
      label: (
        <Link to="/thong-tin-ca-nhan">
          Thông tin cá nhân
        </Link>
      ),
    },
    {
      key: "history",
      label: (
        <Link to="/lich-su-dat-lich">
          Lịch sử đặt lịch
        </Link>
      ),
    },
    {
      type: "divider",
    },
    {
      key : "resetpassword",
      label: (
        <Link to ="/doi-mat-khau">
          Đổi mật khẩu
        </Link>
      )
    },
    {
      key: "chat",
      label:(
        <Link to = "/chat">
          chat
        </Link>
      )
    },
    {
      key: "logout",
      label: (
        <span onClick={handleLogout}>
          Đăng xuất
        </span>
      ),
      danger: true,
    },
  ];

  return (
    <header className="sticky top-0 bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <div className="text-2xl font-bold text-blue-600">
          Nha Khoa DV
        </div>

        <nav className="hidden md:flex gap-10 text-gray-700 font-medium">
          <a href="#home" onClick={()=>navigate("/home")}>Trang chủ</a>
          <a href="#services">Dịch vụ</a>
          <a href="#doctors">Bác sĩ</a>
          <a href="#contact">Liên hệ</a>
        </nav>

        <div className="flex items-center gap-3">

            <button
              onClick={() => navigate("/dat-lich")}
              className="bg-cyan-300 text-white px-5 py-2 rounded-xl"
            >
              Đặt lịch
            </button>
            
          {!user ? (
            <Link
              to="/login"
              className="px-5 py-2 border rounded-xl"
            >
              Đăng nhập
            </Link>
          ) : (
            <Dropdown
              menu={{ items }}
              trigger={["click"]}
            >
              <div className="cursor-pointer">
                
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt=""
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center">
                    <UserOutlined />
                  </div>
                )}
              </div>
            </Dropdown>
          )}

        </div>
      </div>
    </header>
  );
}