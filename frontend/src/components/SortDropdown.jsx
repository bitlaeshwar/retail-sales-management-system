// src/components/SortDropdown.jsx
import React from "react";

const SortDropdown = ({ sortBy, sortOrder, onChange }) => {
  return (
    <div className="card">
      <div className="flex flex-between">
        <div>
          <label style={{ fontSize: 13, fontWeight: 600 }}>Sort By</label>
          <select
            className="select"
            style={{ marginLeft: 8 }}
            value={sortBy}
            onChange={(e) => onChange({ sortBy: e.target.value })}
          >
            <option value="date">Date (Newest First)</option>
            <option value="quantity">Quantity</option>
            <option value="customerName">Customer Name (A–Z)</option>
          </select>
        </div>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600 }}>Order</label>
          <select
            className="select"
            style={{ marginLeft: 8 }}
            value={sortOrder}
            onChange={(e) => onChange({ sortOrder: e.target.value })}
          >
            <option value="desc">Desc</option>
            <option value="asc">Asc</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SortDropdown;
