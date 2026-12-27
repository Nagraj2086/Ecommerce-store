import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex flex-wrap justify-center items-center gap-2 mt-10">

      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="border rounded-lg p-2 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ChevronLeft />
      </button>

      {Array.from(
        { length: totalPages },
        (_, index) => index + 1
      ).map((page) => (

        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          className={`px-4 py-2 rounded-lg border ${
            currentPage === page
              ? "bg-green-600 text-white"
              : "hover:bg-green-50"
          }`}
        >

          {page}

        </button>

      ))}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="border rounded-lg p-2 disabled:opacity-40 disabled:cursor-not-allowed"
      >

        <ChevronRight />

      </button>

    </div>
  );
}

export default Pagination;