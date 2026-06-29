import React from "react";

import {

    Search,
    RefreshCcw

} from "lucide-react";

const BoLocChiDinh = ({
    onSearch
}) => {

    return (

        <div

            className="

                bg-white
                rounded-2xl
                shadow-sm
                border
                border-slate-200
                p-4
                mb-5
            "
        >

            <div

                className="

                    grid
                    grid-cols-1
                    md:grid-cols-2
                    xl:grid-cols-6
                    gap-4
                "
            >

                {/* SEARCH */}

                <div className="xl:col-span-2">

                    <div className="relative">

                        <Search

                            size={18}

                            className="

                                absolute
                                left-3
                                top-1/2
                                -translate-y-1/2
                                text-slate-400
                            "
                        />

                        <input

                            type="text"

                            placeholder="Tên / Mã bệnh nhân"

                            className="

                                w-full
                                h-11
                                pl-10
                                pr-4
                                rounded-xl
                                border
                                border-slate-300
                                outline-none
                                focus:ring-2
                                focus:ring-blue-500
                                focus:border-blue-500
                                transition
                            "
                        />

                    </div>

                </div>

                {/* PHÒNG */}

                <div>

                    <select

                        className="

                            w-full
                            h-11
                            rounded-xl
                            border
                            border-slate-300
                            px-3
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                            focus:border-blue-500
                            transition
                        "

                        defaultValue="3"
                    >

                        <option value="3">
                            Phòng Tiểu Phẫu
                        </option>

                        <option value="4">
                            Phòng X-Quang
                        </option>

                    </select>

                </div>

                {/* BÁC SĨ */}

                <div>

                    <select

                        className="

                            w-full
                            h-11
                            rounded-xl
                            border
                            border-slate-300
                            px-3
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                            focus:border-blue-500
                            transition
                        "

                        defaultValue=""
                    >

                        <option value="">
                            Bác sĩ chỉ định
                        </option>

                        <option value="1">
                            BS. Trần Thịnh
                        </option>

                    </select>

                </div>

                {/* NGÀY */}

                <div>

                    <input

                        type="date"

                        className="

                            w-full
                            h-11
                            rounded-xl
                            border
                            border-slate-300
                            px-3
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                            focus:border-blue-500
                            transition
                        "
                    />

                </div>

                {/* TRẠNG THÁI */}

                <div>

                    <select

                        className="

                            w-full
                            h-11
                            rounded-xl
                            border
                            border-slate-300
                            px-3
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                            focus:border-blue-500
                            transition
                        "

                        defaultValue="all"
                    >

                        <option value="all">
                            Tất cả trạng thái
                        </option>

                        <option value="cho">
                            Đang đợi
                        </option>

                        <option value="dang">
                            Đang làm
                        </option>

                    </select>

                </div>

            </div>

            {/* BUTTON */}

            <div className="mt-4 flex justify-end">

                <button

                    onClick={onSearch}

                    className="

                        h-11
                        px-6
                        rounded-xl
                        bg-blue-600
                        hover:bg-blue-700
                        text-white
                        font-semibold
                        flex
                        items-center
                        gap-2
                        transition
                    "
                >

                    <RefreshCcw size={18} />

                    Lọc dữ liệu

                </button>

            </div>

        </div>
    );
};

export default BoLocChiDinh;