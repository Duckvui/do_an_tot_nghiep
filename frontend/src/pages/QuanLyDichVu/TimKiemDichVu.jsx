import React from 'react';

export function TimKiemDichVu({ search, setSearch }) {
  return (
    <div className="w-full max-w-md mb-6">
      <div className="relative flex items-center group">
        
        {/* ICON KÍNH LÚP (SEARCH ICON) */}
        <div className="absolute left-4 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200 pointer-events-none">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* INPUT TÌM KIẾM */}
        <input
          type="text"
          placeholder="Tìm tên hoặc mô tả dịch vụ..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white border border-slate-200 rounded-xl pl-11 pr-10 py-3 text-[15px] text-slate-800 placeholder-slate-400 outline-none shadow-sm transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />

        {/* NÚT XÓA NHANH (CLEAR TEXT) - Chỉ hiển thị khi có chữ */}
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-3.5 w-6 h-6 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all text-xs font-semibold"
            title="Xóa tìm kiếm"
          >
            ✕
          </button>
        )}

      </div>
    </div>
  );
}