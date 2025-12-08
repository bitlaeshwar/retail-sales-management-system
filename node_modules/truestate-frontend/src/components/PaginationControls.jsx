// src/components/PaginationControls.jsx
import React from "react";

const PaginationControls = ({ pagination, onPageChange }) => {
  const { page, totalPages, totalItems } = pagination;

  return (
    <div className="card flex flex-between" style={{ marginTop: 12 }}>
      <div style={{ fontSize: 13 }}>
        Page {page} of {totalPages} &middot; {totalItems} results
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button
          className="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </button>
        <button
          className="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default PaginationControls;
