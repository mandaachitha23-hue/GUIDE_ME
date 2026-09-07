import {
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react";

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  showPageNumbers = true,
  size = "medium",
  className = "",
}) {
  const safeTotalPages = Math.max(1, totalPages);
  const safeCurrentPage = Math.min(
    Math.max(1, currentPage),
    safeTotalPages
  );

  const pages = getPageNumbers(safeCurrentPage, safeTotalPages);

  const goToPage = (page) => {
    if (
      page >= 1 &&
      page <= safeTotalPages &&
      page !== safeCurrentPage &&
      onPageChange
    ) {
      onPageChange(page);
    }
  };

  const classes = [
    "ui-pagination",
    `ui-pagination-${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav
      className={classes}
      aria-label="Pagination"
    >
      <button
        type="button"
        className="ui-pagination-button ui-pagination-arrow"
        onClick={() => goToPage(safeCurrentPage - 1)}
        disabled={safeCurrentPage === 1}
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
      </button>

      {showPageNumbers && (
        <div className="ui-pagination-pages">
          {pages.map((page, index) => {
            if (page === "...") {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="ui-pagination-ellipsis"
                  aria-hidden="true"
                >
                  <MoreHorizontal size={15} />
                </span>
              );
            }

            const isActive = page === safeCurrentPage;

            return (
              <button
                key={page}
                type="button"
                className={`ui-pagination-button ${
                  isActive ? "active" : ""
                }`}
                onClick={() => goToPage(page)}
                aria-current={isActive ? "page" : undefined}
              >
                {page}
              </button>
            );
          })}
        </div>
      )}

      <button
        type="button"
        className="ui-pagination-button ui-pagination-arrow"
        onClick={() => goToPage(safeCurrentPage + 1)}
        disabled={safeCurrentPage === safeTotalPages}
        aria-label="Next page"
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}

function getPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from(
      { length: totalPages },
      (_, index) => index + 1
    );
  }

  if (currentPage <= 4) {
    return [
      1,
      2,
      3,
      4,
      5,
      "...",
      totalPages,
    ];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "...",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
}