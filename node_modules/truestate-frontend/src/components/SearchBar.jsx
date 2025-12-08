// src/components/SearchBar.jsx
import React from "react";

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="card">
      <label style={{ fontSize: 13, fontWeight: 600, display: "block" }}>
        Search (Customer Name / Phone Number)
      </label>
      <input
        className="input"
        style={{ width: "100%", marginTop: 8 }}
        type="text"
        placeholder="Type to search..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
