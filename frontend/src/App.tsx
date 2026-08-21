import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ReportPage from './pages/ReportPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="reports/products" element={<ReportPage title="Product Report" type="products" />} />
          <Route path="reports/orders" element={<ReportPage title="Order Report" type="orders" />} />
          <Route path="reports/customers" element={<ReportPage title="Customer Report" type="customers" />} />
          <Route path="reports/inventory" element={<ReportPage title="Inventory Report" type="inventory" />} />
          {/* Fallback route */}
          <Route path="*" element={<div style={{ padding: '24px' }}><h3>Page not found or under construction</h3><p>Try clicking on the pre-configured reports if the backend menus are not yet linked to actual frontend components.</p></div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
