// src/components/Layout.jsx
import React from "react";

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <header style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 24 }}>Retail Sales Management</h1>
        <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: 14 }}>
          Search, filter, sort, and explore sales transactions.
        </p>
      </header>
      {children}
    </div>
  );
};

export default Layout;
