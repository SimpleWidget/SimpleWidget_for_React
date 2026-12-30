import React, { useState } from 'react';
import '../../../theme/pagination.scss';

export interface PaginationProps {
  total: number;
  current?: number;
  pageSize?: number;
  /** The available page sizes. When provided a size selector is rendered. */
  pageSelect?: number[];
  showJumpSearch?: boolean;
  onChange?: (page: number) => void;
  /** Fired when the page size is changed through the size selector. */
  onPageSizeChange?: (pageSize: number) => void;
}

/**
 * Pagination — splits a list into pages.
 */
const SPagination: React.FC<PaginationProps> = ({
  total,
  current = 1,
  pageSize: pageSizeProp = 10,
  pageSelect,
  showJumpSearch = false,
  onChange,
  onPageSizeChange,
}) => {
  const [currentPage, setCurrentPage] = useState(current);
  const [pageSize, setPageSize] = useState(pageSizeProp);
  const [syncedCurrent, setSyncedCurrent] = useState(current);
  const [syncedPageSize, setSyncedPageSize] = useState(pageSizeProp);

  // Follow the props when they change.
  if (current !== syncedCurrent) {
    setSyncedCurrent(current);
    setCurrentPage(current);
  }
  if (pageSizeProp !== syncedPageSize) {
    setSyncedPageSize(pageSizeProp);
    setPageSize(pageSizeProp);
  }

  const totalPages = Math.ceil(total / pageSize);

  const pages = Array.from({ length: Math.max(0, totalPages) }, (_, i) => i + 1);

  const handleClick = (page: number) => {
    if (!Number.isFinite(page) || page < 1 || page > totalPages) return;
    setCurrentPage(page);
    onChange?.(page);
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      handleClick(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      handleClick(currentPage + 1);
    }
  };

  const handleJumpEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const target = e.target as HTMLInputElement;
      const page = parseInt(target.value, 10);
      if (!Number.isFinite(page)) {
        target.value = '';
        return;
      }
      handleClick(page);
      target.value = '';
    }
  };

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const size = parseInt(e.target.value, 10);
    if (!Number.isFinite(size) || size <= 0) return;
    setPageSize(size);
    setCurrentPage(1);
    onPageSizeChange?.(size);
    onChange?.(1);
  };

  return (
    <div className="sw-pagination">
      <button
        className="sw-pagination__button"
        disabled={currentPage <= 1}
        onClick={handlePrev}
      >
        ‹
      </button>

      <div className="sw-pagination__pages">
        {pages.map(page => (
          <div
            key={page}
            className={`sw-pagination__item ${currentPage === page ? 'sw-pagination__item--active' : ''}`}
            onClick={() => handleClick(page)}
          >
            {page}
          </div>
        ))}
      </div>

      <button
        className="sw-pagination__button"
        disabled={currentPage >= totalPages}
        onClick={handleNext}
      >
        ›
      </button>

      {pageSelect && pageSelect.length > 0 && (
        <select
          className="sw-pagination__size"
          value={String(pageSize)}
          onChange={handlePageSizeChange}
        >
          {pageSelect.map(size => (
            <option key={size} value={String(size)}>
              {size} / page
            </option>
          ))}
        </select>
      )}

      {showJumpSearch && (
        <input
          type="number"
          className="sw-pagination__jump"
          placeholder="跳转"
          onKeyUp={handleJumpEnter}
        />
      )}
    </div>
  );
};

export default SPagination;
