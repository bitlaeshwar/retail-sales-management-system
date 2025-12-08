// src/services/salesService.js
const {
    applySearch,
    applyFilters,
    applySorting,
    applyPagination,
    getFilterMetadata
  } = require("../utils/filterUtils");
  
  let salesData = [];
  
  /**
   * Initialize data from CSV
   */
  function setSalesData(data) {
    salesData = data;
  }
  
  /**
   * Get sales data with search + filters + sorting + pagination
   */
  function getSales(options) {
    const {
      search,
      regions,
      genders,
      ageMin,
      ageMax,
      productCategories,
      tags,
      paymentMethods,
      dateFrom,
      dateTo,
      sortBy,
      sortOrder,
      page,
      pageSize
    } = options;
  
    let data = [...salesData];
  
    data = applySearch(data, search);
  
    data = applyFilters(data, {
      regions,
      genders,
      ageMin,
      ageMax,
      productCategories,
      tags,
      paymentMethods,
      dateFrom,
      dateTo
    });
  
    const finalSortBy = sortBy || "date";
    const finalSortOrder = sortOrder || "desc"; // date newest first by default
    data = applySorting(data, finalSortBy, finalSortOrder);
  
    const { pageData, pagination } = applyPagination(
      data,
      page || 1,
      pageSize || 10
    );
  
    return { data: pageData, pagination };
  }
  
  /**
   * Expose metadata for filters
   */
  function getMetadata() {
    return getFilterMetadata(salesData);
  }
  
  module.exports = {
    setSalesData,
    getSales,
    getMetadata
  };
  