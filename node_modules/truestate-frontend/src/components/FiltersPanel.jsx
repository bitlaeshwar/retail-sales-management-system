// src/components/FiltersPanel.jsx
import React from "react";

function multiSelectOptions(list) {
  return list || [];
}

const FiltersPanel = ({
  metadata,
  filters,
  onChange,
  onReset
}) => {
  const meta = metadata || {};

  const handleMultiChange = (field, e) => {
    const values = Array.from(e.target.selectedOptions).map((opt) => opt.value);
    onChange({ [field]: values });
  };

  return (
    <div className="card">
      <div className="flex flex-between">
        <h3 style={{ margin: 0, fontSize: 16 }}>Filters</h3>
        <button className="button" onClick={onReset}>
          Reset
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 12,
          marginTop: 12,
          fontSize: 13
        }}
      >
        {/* Customer Region */}
        <div>
          <label>Customer Region</label>
          <select
            multiple
            className="select"
            style={{ width: "100%", height: 80 }}
            value={filters.regions}
            onChange={(e) => handleMultiChange("regions", e)}
          >
            {multiSelectOptions(meta.regions).map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        {/* Gender */}
        <div>
          <label>Gender</label>
          <select
            multiple
            className="select"
            style={{ width: "100%", height: 80 }}
            value={filters.genders}
            onChange={(e) => handleMultiChange("genders", e)}
          >
            {multiSelectOptions(meta.genders).map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        {/* Product Category */}
        <div>
          <label>Product Category</label>
          <select
            multiple
            className="select"
            style={{ width: "100%", height: 80 }}
            value={filters.productCategories}
            onChange={(e) => handleMultiChange("productCategories", e)}
          >
            {multiSelectOptions(meta.productCategories).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Tags */}
        <div>
          <label>Tags</label>
          <select
            multiple
            className="select"
            style={{ width: "100%", height: 80 }}
            value={filters.tags}
            onChange={(e) => handleMultiChange("tags", e)}
          >
            {multiSelectOptions(meta.tags).map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Payment Method */}
        <div>
          <label>Payment Method</label>
          <select
            multiple
            className="select"
            style={{ width: "100%", height: 80 }}
            value={filters.paymentMethods}
            onChange={(e) => handleMultiChange("paymentMethods", e)}
          >
            {multiSelectOptions(meta.paymentMethods).map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* Age Range */}
        <div>
          <label>Age Range</label>
          <div className="flex" style={{ gap: 8, marginTop: 4 }}>
            <input
              className="input"
              style={{ width: "50%" }}
              type="number"
              placeholder={
                meta.ageRange ? `Min (${meta.ageRange.min})` : "Min"
              }
              value={filters.ageMin}
              onChange={(e) =>
                onChange({ ageMin: e.target.value === "" ? "" : e.target.value })
              }
            />
            <input
              className="input"
              style={{ width: "50%" }}
              type="number"
              placeholder={
                meta.ageRange ? `Max (${meta.ageRange.max})` : "Max"
              }
              value={filters.ageMax}
              onChange={(e) =>
                onChange({ ageMax: e.target.value === "" ? "" : e.target.value })
              }
            />
          </div>
        </div>

        {/* Date Range */}
        <div>
          <label>Date From</label>
          <input
            className="input"
            style={{ width: "100%", marginTop: 4 }}
            type="date"
            value={filters.dateFrom}
            onChange={(e) => onChange({ dateFrom: e.target.value })}
          />
        </div>
        <div>
          <label>Date To</label>
          <input
            className="input"
            style={{ width: "100%", marginTop: 4 }}
            type="date"
            value={filters.dateTo}
            onChange={(e) => onChange({ dateTo: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
};

export default FiltersPanel;
