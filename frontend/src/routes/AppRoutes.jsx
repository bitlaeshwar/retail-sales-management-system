// src/routes/AppRoutes.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SalesDashboard from "../pages/SalesDashboard";

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<SalesDashboard />} />
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
