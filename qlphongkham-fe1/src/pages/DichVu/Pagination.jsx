import React from 'react';

export function Pagination({ currentPage, totalPages, setCurrentPage }) {
  if (totalPages <= 1) return null;

  // Thuật toán hiển thị số trang thông minh (Ví dụ: 1 ... 4 5 6 ... 20)
  const getPaginationRange = () => {
    const delta = 2; // Số lượng trang hiển thị xung quanh trang hiện tại
    const range = [];
    const rangeWithDots = [];
    let l;

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
        range.push(i);
      }
    }

    for (let i of range) {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l > 2) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      l = i;
    }

    return rangeWithDots;
  };

  const paginationRange = getPaginationRange();

  return (
    <div className="flex items-center justify-center gap-1.5 mt-6 select-none">
      
      {/* NÚT QUAY LẠI (PREV) */}
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
        className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50/50 disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-slate-200 disabled:hover:text-slate-400 disabled:cursor-not-allowed transition-all duration-200"
        title="Trang trước"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* DANH SÁCH SỐ TRANG */}
      {paginationRange.map((page, index) => {
        if (page === '...') {
          return (
            <span 
              key={`dots-${index}`} 
              className="w-10 h-10 flex items-center justify-center text-slate-400 font-medium text-sm"
            >
              •••
            </span>
          );
        }

        const isCurrent = currentPage === page;

        return (
          <button
            key={`page-${page}`}
            onClick={() => setCurrentPage(page)}
            className={`w-10 h-10 flex items-center justify-center rounded-xl text-sm font-semibold border transition-all duration-200 active:scale-95 ${
              isCurrent
                ? "bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-500/20"
                : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            {page}
          </button>
        );
      })}

      {/* NÚT TIẾP THEO (NEXT) */}
      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
        className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50/50 disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-slate-200 disabled:hover:text-slate-400 disabled:cursor-not-allowed transition-all duration-200"
        title="Trang sau"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

    </div>
  );
}