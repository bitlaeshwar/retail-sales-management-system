// src/routes/salesRoutes.js
const express = require("express");
const router = express.Router();
const salesController = require("../controllers/salesController");

// GET /api/sales
router.get("/", salesController.getSales);

// GET /api/sales/metadata
router.get("/metadata", salesController.getMetadata);

module.exports = router;
