// src/pages/SalesDashboard.jsx
import React from "react";
import Layout from "../components/Layout";
import SearchBar from "../components/SearchBar";
import FiltersPanel from "../components/FiltersPanel";
import SortDropdown from "../components/SortDropdown";
import TransactionsTable from "../components/TransactionsTable";
import PaginationControls from "../components/PaginationControls";
import { useSalesData } from "../hooks/useSalesData";

const SalesDashboard = () => {
  const {
    filters,
    metadata,
    sales,
    pagination,
    loading,
    error,
    updateFilters,
    resetFilters
  } = useSalesData();

  return (
    <Layout>
      <SearchBar
        value={filters.search}
        onChange={(search) => updateFilters({ search })}
      />

      <div className="mt-16">
        <FiltersPanel
          metadata={metadata}
          filters={filters}
          onChange={updateFilters}
          onReset={resetFilters}
        />
      </div>

      <div className="mt-16">
        <SortDropdown
          sortBy={filters.sortBy}
          sortOrder={filters.sortOrder}
          onChange={updateFilters}
        />
      </div>

      <div className="mt-16">
        {loading && (
          <div className="card">
            <p style={{ margin: 0 }}>Loading...</p>
          </div>
        )}
        {error && !loading && (
          <div className="card">
            <p style={{ margin: 0, color: "red" }}>{error}</p>
          </div>
        )}
        {!loading && !error && <TransactionsTable data={sales} />}
      </div>

      <PaginationControls
        pagination={pagination}
        onPageChange={(page) => updateFilters({ page })}
      />
    </Layout>
  );
};

export default SalesDashboard;
