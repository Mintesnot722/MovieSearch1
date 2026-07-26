import { PaginationProps } from "../types/paginationProps";

const Pagination = ({ page, totalPages, onPageChange }: PaginationProps) => {
  return (
    <div className="flex justify-center gap-x-4 items-center">
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="h-8 rounded bg-black text-white w-20"
      >
        Previous
      </button>

      <span>
        {page} / {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className="h-8 rounded bg-black text-white w-16"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
