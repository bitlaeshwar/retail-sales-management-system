// src/controllers/salesController.js
const salesService = require("../services/salesService");

function parseArrayParam(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return String(value)
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
}

async function getSales(req, res) {
  try {
    const {
      search,
      region,
      gender,
      ageMin,
      ageMax,
      productCategory,
      tag,
      paymentMethod,
      dateFrom,
      dateTo,
      sortBy,
      sortOrder,
      page,
      pageSize
    } = req.query;

    const result = salesService.getSales({
      search: search || "",
      regions: parseArrayParam(region),
      genders: parseArrayParam(gender),
      ageMin: ageMin ? Number(ageMin) : undefined,
      ageMax: ageMax ? Number(ageMax) : undefined,
      productCategories: parseArrayParam(productCategory),
      tags: parseArrayParam(tag),
      paymentMethods: parseArrayParam(paymentMethod),
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
      sortBy,
      sortOrder,
      page: page ? Number(page) : 1,
      pageSize: pageSize ? Number(pageSize) : 10
    });

    res.json(result);
  } catch (error) {
    console.error("Error in getSales:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

async function getMetadata(req, res) {
  try {
    const meta = salesService.getMetadata();
    res.json(meta);
  } catch (error) {
    console.error("Error in getMetadata:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = {
  getSales,
  getMetadata
};
