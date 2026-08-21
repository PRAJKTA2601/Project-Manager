import React, { useEffect, useState } from 'react';
import DataTable from '../components/DataTable';

interface ReportPageProps {
  title: string;
  type: 'products' | 'orders' | 'customers' | 'inventory';
}

const generateData = () => {
  const products = [];
  const orders = [];
  const customers = [];
  const inventory = [];

  const categories = ["Women's Clothing", "Men's Clothing", "Footwear", "Accessories"];
  const statuses = ['Active', 'Low Stock', 'Out of Stock'];
  const orderStatuses = ['Delivered', 'Processing', 'Shipped', 'Cancelled'];

  for (let i = 1; i <= 50; i++) {
    products.push({
      id: 100 + i,
      name: `Product ${i} Style`,
      category: categories[i % 4],
      price: `₹${(Math.random() * 5000 + 500).toFixed(0)}`,
      stock: Math.floor(Math.random() * 200),
      status: statuses[i % 3]
    });

    orders.push({
      id: `ORD-00${i}`,
      customer: `Customer Name ${i}`,
      date: `2026-07-${(i % 28) + 1}`,
      total: `₹${(Math.random() * 15000 + 1000).toFixed(0)}`,
      status: orderStatuses[i % 4]
    });

    customers.push({
      id: `CUS-00${i}`,
      name: `Customer Name ${i}`,
      email: `customer${i}@example.com`,
      joined: `2025-${(i % 12) + 1}-15`,
      totalOrders: Math.floor(Math.random() * 30)
    });

    inventory.push({
      sku: `SKU-00${i}`,
      product: `Product ${i} Style`,
      warehouse: i % 2 === 0 ? 'East Coast' : 'West Coast',
      qty: Math.floor(Math.random() * 200),
      reorderLevel: 30
    });
  }
  return { products, orders, customers, inventory };
};

const mockData = generateData();

const columnsMap = {
  products: [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Product Name' },
    { key: 'category', label: 'Category' },
    { key: 'price', label: 'Price' },
    { key: 'stock', label: 'Stock' },
    { key: 'status', label: 'Status' },
  ],
  orders: [
    { key: 'id', label: 'Order ID' },
    { key: 'customer', label: 'Customer' },
    { key: 'date', label: 'Date' },
    { key: 'total', label: 'Total' },
    { key: 'status', label: 'Status' },
  ],
  customers: [
    { key: 'id', label: 'Customer ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'joined', label: 'Date Joined' },
    { key: 'totalOrders', label: 'Total Orders' },
  ],
  inventory: [
    { key: 'sku', label: 'SKU' },
    { key: 'product', label: 'Product' },
    { key: 'warehouse', label: 'Warehouse' },
    { key: 'qty', label: 'Quantity' },
    { key: 'reorderLevel', label: 'Reorder Level' },
  ]
};

const ReportPage: React.FC<ReportPageProps> = ({ title, type }) => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch report data
    setLoading(true);
    setTimeout(() => {
      setData(mockData[type] || []);
      setLoading(false);
    }, 500);
  }, [type]);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader" />
      </div>
    );
  }

  return (
    <div>
      <DataTable 
        title={title}
        columns={columnsMap[type] || []}
        data={data}
      />
    </div>
  );
};

export default ReportPage;
