// src/utils/queryString.js

export function buildQueryParams(state) {
    const params = new URLSearchParams();
  
    if (state.search) params.set("search", state.search);
  
    if (state.regions.length) params.set("region", state.regions.join(","));
    if (state.genders.length) params.set("gender", state.genders.join(","));
    if (state.productCategories.length)
      params.set("productCategory", state.productCategories.join(","));
    if (state.tags.length) params.set("tag", state.tags.join(","));
    if (state.paymentMethods.length)
      params.set("paymentMethod", state.paymentMethods.join(","));
  
    if (state.ageMin !== "") params.set("ageMin", state.ageMin);
    if (state.ageMax !== "") params.set("ageMax", state.ageMax);
    if (state.dateFrom) params.set("dateFrom", state.dateFrom);
    if (state.dateTo) params.set("dateTo", state.dateTo);
  
    if (state.sortBy) params.set("sortBy", state.sortBy);
    if (state.sortOrder) params.set("sortOrder", state.sortOrder);
  
    params.set("page", state.page);
    params.set("pageSize", 10);
  
    return params;
  }
  