// src/index.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { loadSalesData } = require("./utils/csvLoader");
const salesRoutes = require("./routes/salesRoutes");
const { setSalesData } = require("./services/salesService");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// API routes
app.use("/api/sales", salesRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
app.get("/", (req, res) => {
    res.send("Retail Sales API is running. Try /health or /api/sales");
  });
  
// Start server after loading CSV
loadSalesData()
  .then((data) => {
    setSalesData(data);
    app.listen(PORT, () => {
      console.log(`Backend server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to load sales data:", error);
    process.exit(1);
  });
