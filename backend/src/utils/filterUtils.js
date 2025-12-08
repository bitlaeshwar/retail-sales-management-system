// src/utils/filterUtils.js

/**
 * Applies search across customerName and phoneNumber (case-insensitive)
 */
function applySearch(data, search) {
    if (!search || !search.trim()) return data;
    const term = search.trim().toLowerCase();
  
    return data.filter((item) => {
      const name = (item.customerName || "").toLowerCase();
      const phone = (item.phoneNumber || "").toLowerCase();
      return name.includes(term) || phone.includes(term);
    });
  }
  
  /**
   * Multi-select / range filters
   */
  function applyFilters(data, filters) {
    const {
      regions,
      genders,
      ageMin,
      ageMax,
      productCategories,
      tags,
      paymentMethods,
      dateFrom,
      dateTo
    } = filters;
  
    return data.filter((item) => {
      // Region
      if (regions && regions.length > 0 && !regions.includes(item.customerRegion)) {
        return false;
      }
  
      // Gender
      if (genders && genders.length > 0 && !genders.includes(item.gender)) {
        return false;
      }
  
      // Age range (handle invalid ranges gracefully)
      const age = item.age || 0;
      if (typeof ageMin === "number" && !Number.isNaN(ageMin) && age < ageMin) {
        return false;
      }
      if (typeof ageMax === "number" && !Number.isNaN(ageMax) && age > ageMax) {
        return false;
      }
  
      // Product Category
      if (
        productCategories &&
        productCategories.length > 0 &&
        !productCategories.includes(item.productCategory)
      ) {
        return false;
      }
  
      // Tags: match if record has ANY of the selected tags
      if (tags && tags.length > 0) {
        const itemTags = item.tags || [];
        const hasAnyTag = itemTags.some((t) => tags.includes(t));
        if (!hasAnyTag) return false;
      }
  
      // Payment Method
      if (
        paymentMethods &&
        paymentMethods.length > 0 &&
        !paymentMethods.includes(item.paymentMethod)
      ) {
        return false;
      }
  
      // Date Range
      if (dateFrom || dateTo) {
        const date = new Date(item.date);
        if (date.toString() === "Invalid Date") {
          // skip invalid dates (but don't crash)
          return false;
        }
        if (dateFrom) {
          const from = new Date(dateFrom);
          if (date < from) return false;
        }
        if (dateTo) {
          const to = new Date(dateTo);
          // to end of the day
          to.setHours(23, 59, 59, 999);
          if (date > to) return false;
        }
      }
  
      return true;
    });
  }
  
  /**
   * Sorting logic
   */
  function applySorting(data, sortBy, sortOrder = "asc") {
    const order = sortOrder === "desc" ? -1 : 1;
    const sorted = [...data];
  
    sorted.sort((a, b) => {
      switch (sortBy) {
        case "date": {
          const d1 = new Date(a.date);
          const d2 = new Date(b.date);
          if (d1 < d2) return -1 * order;
          if (d1 > d2) return 1 * order;
          return 0;
        }
        case "quantity": {
          const q1 = a.quantity || 0;
          const q2 = b.quantity || 0;
          if (q1 < q2) return -1 * order;
          if (q1 > q2) return 1 * order;
          return 0;
        }
        case "customerName": {
          const n1 = (a.customerName || "").toLowerCase();
          const n2 = (b.customerName || "").toLowerCase();
          if (n1 < n2) return -1 * order;
          if (n1 > n2) return 1 * order;
          return 0;
        }
        default:
          return 0;
      }
    });
  
    return sorted;
  }
  
  /**
   * Pagination
   */
  function applyPagination(data, page = 1, pageSize = 10) {
    const totalItems = data.length;
    const totalPages = Math.ceil(totalItems / pageSize) || 1;
    const currentPage = Math.min(Math.max(page, 1), totalPages);
  
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
  
    const pageData = data.slice(start, end);
  
    return {
      pageData,
      pagination: {
        page: currentPage,
        pageSize,
        totalItems,
        totalPages
      }
    };
  }
  
  /**
   * Extract filter metadata for frontend (distinct values + ranges)
   */
  function getFilterMetadata(data) {
    const regions = new Set();
    const genders = new Set();
    const productCategories = new Set();
    const paymentMethods = new Set();
    const tags = new Set();
    let minAge = Infinity;
    let maxAge = -Infinity;
    let minDate = null;
    let maxDate = null;
  
    data.forEach((item) => {
      if (item.customerRegion) regions.add(item.customerRegion);
      if (item.gender) genders.add(item.gender);
      if (item.productCategory) productCategories.add(item.productCategory);
      if (item.paymentMethod) paymentMethods.add(item.paymentMethod);
  
      if (Array.isArray(item.tags)) {
        item.tags.forEach((t) => {
          if (t) tags.add(t);
        });
      }
  
      if (typeof item.age === "number" && !Number.isNaN(item.age)) {
        minAge = Math.min(minAge, item.age);
        maxAge = Math.max(maxAge, item.age);
      }
  
      const d = new Date(item.date);
      if (d.toString() !== "Invalid Date") {
        if (!minDate || d < minDate) minDate = d;
        if (!maxDate || d > maxDate) maxDate = d;
      }
    });
  
    return {
      regions: Array.from(regions).sort(),
      genders: Array.from(genders).sort(),
      productCategories: Array.from(productCategories).sort(),
      paymentMethods: Array.from(paymentMethods).sort(),
      tags: Array.from(tags).sort(),
      ageRange:
        minAge === Infinity || maxAge === -Infinity
          ? null
          : { min: minAge, max: maxAge },
      dateRange:
        minDate && maxDate
          ? {
              min: minDate.toISOString().slice(0, 10),
              max: maxDate.toISOString().slice(0, 10)
            }
          : null
    };
  }
  
  module.exports = {
    applySearch,
    applyFilters,
    applySorting,
    applyPagination,
    getFilterMetadata
  };
  