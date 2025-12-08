// src/hooks/useSalesData.js
import { useEffect, useState } from "react";
import { fetchSales, fetchMetadata } from "../services/api";
import { buildQueryParams } from "../utils/queryString";

const initialState = {
  search: "",
  regions: [],
  genders: [],
  productCategories: [],
  tags: [],
  paymentMethods: [],
  ageMin: "",
  ageMax: "",
  dateFrom: "",
  dateTo: "",
  sortBy: "date",
  sortOrder: "desc",
  page: 1
};

export function useSalesData() {
  const [filters, setFilters] = useState(initialState);
  const [metadata, setMetadata] = useState(null);
  const [sales, setSales] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 10,
    totalItems: 0,
    totalPages: 1
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load metadata once
  useEffect(() => {
    fetchMetadata()
      .then(setMetadata)
      .catch((err) => {
        console.error("Metadata error:", err);
      });
  }, []);

  // Load sales when filters change
  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const params = buildQueryParams(filters);
        const data = await fetchSales(Object.fromEntries(params.entries()));
        setSales(data.data);
        setPagination(data.pagination);
      } catch (err) {
        console.error("Fetch sales error:", err);
        setError("Failed to load sales data.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [filters]);

  function updateFilters(partial) {
    setFilters((prev) => ({
      ...prev,
      ...partial,
      page: partial.page ?? 1 // reset to page 1 unless explicit
    }));
  }

  function resetFilters() {
    setFilters({ ...initialState });
  }

  return {
    filters,
    metadata,
    sales,
    pagination,
    loading,
    error,
    updateFilters,
    resetFilters
  };
}
