import { useNavigate } from "react-router-dom";

export function Navbar({

  user,

  showMenu,

  setShowMenu,

  handleLogout

}) {

  const navigate =
    useNavigate();

  return (

    <nav
      className="
        h-16
        bg-white
        border-b
        border-slate-200
        px-6
        flex
        items-center
        justify-between
      "
    >

      {/* =========================
          TITLE
      ========================= */}

      <div>

        <h1
          className="
            text-lg
            font-semibold
            text-slate-800
            mb-0
          "
        >

          Tổng quan

        </h1>

        <p
          className="
            text-xs
            text-slate-400
            mt-0.5
          "
        >

          Hệ thống quản lý phòng khám

        </p>

      </div>

      {/* =========================
          USER
      ========================= */}

      <div
        className="
          relative
        "
      >

        {/* USER BUTTON */}

        <div

          className="
            flex
            items-center
            gap-3
            cursor-pointer
            px-3
            py-2
            rounded-2xl
            hover:bg-slate-100
            transition-all
          "

          onClick={() =>
            setShowMenu(
              !showMenu
            )
          }
        >

          {/* AVATAR */}

          {

            user?.avatar_url

            ? (

              <img

                src={
                  user.avatar_url
                }

                alt="avatar"

                className="
                  w-10
                  h-10
                  rounded-full
                  object-cover
                  border-2
                  border-slate-200
                "
              />

            )

            : (

              <div
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-indigo-500
                  text-white
                  flex
                  items-center
                  justify-center
                  font-semibold
                  text-sm
                "
              >

                {

                  user?.name
                  ?.charAt(0)
                  ?.toUpperCase()

                }

              </div>
            )
          }

          {/* INFO */}

          <div
            className="
              hidden
              md:flex
              flex-col
            "
          >

            <span
              className="
                font-semibold
                text-slate-700
                text-sm
              "
            >

              {user.name}

            </span>

            <span
              className="
                text-xs
                text-slate-400
              "
            >

              {user.role}

            </span>

          </div>

        </div>

        {/* =========================
            DROPDOWN
        ========================= */}

        {

          showMenu && (

            <div
              className="
                absolute
                right-0
                top-14
                w-64
                bg-white
                rounded-3xl
                shadow-xl
                border
                border-slate-100
                overflow-hidden
                z-50
              "
            >

              {/* HEADER */}

              <div
                className="
                  p-5
                  border-b
                  border-slate-100
                  flex
                  items-center
                  gap-3
                "
              >

                {

                  user?.avatar_url

                  ? (

                    <img

                      src={
                        user.avatar_url
                      }

                      alt="avatar"

                      className="
                        w-14
                        h-14
                        rounded-full
                        object-cover
                        border-2
                        border-slate-200
                      "
                    />

                  )

                  : (

                    <div
                      className="
                        w-14
                        h-14
                        rounded-full
                        bg-indigo-500
                        text-white
                        flex
                        items-center
                        justify-center
                        text-lg
                        font-bold
                      "
                    >

                      {

                        user?.name
                        ?.charAt(0)
                        ?.toUpperCase()

                      }

                    </div>
                  )
                }

                <div>

                  <p
                    className="
                      font-semibold
                      text-slate-800
                      mb-0
                    "
                  >

                    {user.name}

                  </p>

                  <p
                    className="
                      text-sm
                      text-slate-500
                      mb-0
                    "
                  >

                    {user.role}

                  </p>

                </div>

              </div>

              {/* MENU */}

              <div
                className="
                  p-3
                "
              >

                {/* PROFILE */}

                <button

                  onClick={() => {

                    navigate(
                      "/thong-tin-ca-nhan"
                    );

                    setShowMenu(false);
                  }}

                  className="
                    w-full
                    flex
                    items-center
                    gap-3
                    px-4
                    py-3
                    rounded-2xl
                    hover:bg-slate-100
                    transition-all
                    text-slate-700
                    font-medium
                  "
                >

                  <i
                    className="
                      bi
                      bi-person
                    "
                  ></i>

                  <span>

                    Thông tin cá nhân

                  </span>

                </button>
                     <button

                  onClick={() => {

                    navigate(
                      "/doi-mat-khau"
                    );

                    setShowMenu(false);
                  }}

                  className="
                    w-full
                    flex
                    items-center
                    gap-3
                    px-4
                    py-3
                    rounded-2xl
                    hover:bg-slate-100
                    transition-all
                    text-slate-700
                    font-medium
                  "
                >

                  <i
                    className="
                      bi
                      bi-person
                    "
                  ></i>

                  <span>

                    Đổi mật khẩu

                  </span>

                </button>
                <button 
                onClick={() => { navigate( "/diem-danh" ); 
                setShowMenu(false); }} 
                className=" w-full flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-slate-100 transition-all text-slate-700 font-medium " >
                   <i className=" bi bi-calendar-check " >
                    </i> 
                    <span> Điểm danh </span>
                </button>
                <button

                    onClick={() => {

                      navigate("/chat");

                      setShowMenu(false);

                    }}

                    className="
                      w-full
                      flex
                      items-center
                      gap-3
                      px-4
                      py-3
                      rounded-2xl
                      hover:bg-slate-100
                      transition-all
                      text-slate-700
                      font-medium
                    "
                  >

                    <i
                      className="
                        bi
                        bi-chat-dots
                      "
                    ></i>

                    <span>

                      Chat

                    </span>

                  </button>
                <button

                  onClick={() => {

                    navigate("/thong-bao");

                    setShowMenu(false);

                  }}

                  className="
                    w-full
                    flex
                    items-center
                    gap-3
                    px-4
                    py-3
                    rounded-2xl
                    hover:bg-slate-100
                    transition-all
                    text-slate-700
                    font-medium
                  "
                >

                  <i
                    className="
                      bi
                      bi-bell
                    "
                  ></i>

                  <span>

                    Thông báo

                  </span>

                </button>
                {/* LOGOUT */}

                <button

                  onClick={
                    handleLogout
                  }

                  className="
                    w-full
                    flex
                    items-center
                    gap-3
                    px-4
                    py-3
                    rounded-2xl
                    text-red-500
                    hover:bg-red-50
                    transition-all
                    mt-2
                    font-medium
                  "
                >

                  <i
                    className="
                      bi
                      bi-box-arrow-right
                    "
                  ></i>

                  <span>

                    Đăng xuất

                  </span>

                </button>

              </div>

            </div>
          )
        }

      </div>

    </nav>
  );
}