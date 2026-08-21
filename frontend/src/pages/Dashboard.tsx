import React from 'react';
import { ShoppingCart, Users, Package, TrendingUp, ArrowUpDown, ArrowUp, ArrowDown, RotateCcw } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, Legend
} from 'recharts';

const rawData = [
  { name: 'Jan', sales: 4000, orders: 240 },
  { name: 'Feb', sales: 3000, orders: 139 },
  { name: 'Mar', sales: 2000, orders: 980 },
  { name: 'Apr', sales: 2780, orders: 390 },
  { name: 'May', sales: 1890, orders: 480 },
  { name: 'Jun', sales: 2390, orders: 380 },
  { name: 'Jul', sales: 3490, orders: 430 },
];

// ─── Sort Types ─────────────────────────────────────────────────────────────
// 1. CHRONOLOGICAL  → original order (Jan → Jul) — no sorting applied
// 2. ASCENDING      → lowest sales to highest (↑)
// 3. DESCENDING     → highest sales to lowest (↓)

type SortType = 'chronological' | 'ascending' | 'descending';

const sortOptions: { type: SortType; label: string; icon: React.ReactNode; desc: string }[] = [
  { type: 'chronological', label: '📅 Default',      icon: <RotateCcw size={14} />, desc: 'Jan → Jul — original month order' },
  { type: 'ascending',     label: '⬆️ Low → High',  icon: <ArrowUp size={14} />,   desc: 'Lowest sales month shown first' },
  { type: 'descending',    label: '⬇️ High → Low',  icon: <ArrowDown size={14} />, desc: 'Highest sales month shown first' },
];

const StatCard = ({ title, value, icon: Icon, gradient }: any) => (
  <div className="card" style={{
    padding: '28px',
    flex: '1',
    minWidth: '200px',
    background: gradient,
    color: '#fff',
    margin: 0
  }}>
    <div className="flex-between">
      <div>
        <p style={{ fontSize: '0.85rem', opacity: 0.85, marginBottom: 8 }}>{title}</p>
        <h3 style={{ fontSize: '2rem', fontWeight: 800 }}>{value}</h3>
      </div>
      <div style={{ background: 'rgba(255,255,255,0.2)', padding: 16, borderRadius: '50%', display: 'flex' }}>
        <Icon size={26} />
      </div>
    </div>
  </div>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: '#1e1e2d',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 12,
        padding: '12px 16px',
        color: '#fff',
        fontSize: '0.9rem'
      }}>
        <p style={{ fontWeight: 700, marginBottom: 6 }}>{label}</p>
        {payload.map((p: any) => (
          <p key={p.dataKey} style={{ color: p.color }}>
            {p.dataKey === 'sales' ? '₹' : ''}{p.value.toLocaleString()}
            {p.dataKey === 'orders' ? ' orders' : ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Dashboard: React.FC = () => {
  const [sortType, setSortType] = React.useState<SortType>('chronological');
  const [chartType, setChartType] = React.useState<'bar' | 'line'>('bar');

  const sortedData = React.useMemo(() => {
    if (sortType === 'ascending')  return [...rawData].sort((a, b) => a.sales - b.sales);
    if (sortType === 'descending') return [...rawData].sort((a, b) => b.sales - a.sales);
    return rawData; // chronological — original order
  }, [sortType]);

  return (
    <div>
      <h1 style={{ marginBottom: 8, fontSize: '1.8rem', fontWeight: 800 }}>Dashboard Overview</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 32 }}>Welcome back! Here's what's happening at ShopSphere.</p>

      {/* ── Stat Cards ── */}
      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 32 }}>
        <StatCard title="Total Sales"      value="₹24,78,000" icon={TrendingUp}   gradient="linear-gradient(135deg,#4f46e5,#7c3aed)" />
        <StatCard title="Total Orders"     value="1,245"      icon={ShoppingCart} gradient="linear-gradient(135deg,#0ea5e9,#2563eb)" />
        <StatCard title="Total Customers"  value="842"        icon={Users}        gradient="linear-gradient(135deg,#f43f5e,#e11d48)" />
        <StatCard title="Products"         value="3,492"      icon={Package}      gradient="linear-gradient(135deg,#10b981,#059669)" />
      </div>

      {/* ── Chart Card ── */}
      <div className="card" style={{ marginBottom: 0 }}>

        {/* Chart Header */}
        <div className="flex-between" style={{ marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Sales Analytics</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: 2 }}>Monthly sales & orders overview</p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>

            {/* Chart Type Toggle */}
            <div style={{ display: 'flex', background: '#f1f5f9', borderRadius: 8, padding: 4, gap: 4 }}>
              {(['bar', 'line'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setChartType(type)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 6,
                    border: 'none',
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    background: chartType === type ? '#fff' : 'transparent',
                    color: chartType === type ? 'var(--color-primary)' : 'var(--color-text-muted)',
                    boxShadow: chartType === type ? '0 1px 4px rgba(0,0,0,0.1)' : 'none'
                  }}
                >
                  {type === 'bar' ? '▮▮ Bar' : '╱ Line'}
                </button>
              ))}
            </div>

            {/* Sort Buttons */}
            <div style={{ display: 'flex', background: '#f1f5f9', borderRadius: 8, padding: 4, gap: 4 }}>
              {sortOptions.map(opt => (
                <button
                  key={opt.type}
                  onClick={() => setSortType(opt.type)}
                  title={opt.desc}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 6,
                    border: 'none',
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                    background: sortType === opt.type ? 'var(--color-primary)' : 'transparent',
                    color: sortType === opt.type ? '#fff' : 'var(--color-text-muted)',
                    boxShadow: sortType === opt.type ? '0 2px 8px rgba(79,70,229,0.35)' : 'none'
                  }}
                >
                  {opt.icon} {opt.label}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Sort Description Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          background: 'var(--color-primary-light)',
          color: 'var(--color-primary)',
          fontSize: '0.78rem',
          fontWeight: 600,
          padding: '4px 12px',
          borderRadius: 'var(--radius-full)',
          marginBottom: 20
        }}>
          <ArrowUpDown size={12} />
          Sorted: {sortOptions.find(o => o.type === sortType)?.desc}
        </div>

        {/* Chart */}
        <ResponsiveContainer width="100%" height={320}>
          {chartType === 'bar' ? (
            <BarChart data={sortedData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} style={{ fontSize: '0.8rem' }} />
              <YAxis axisLine={false} tickLine={false} style={{ fontSize: '0.8rem' }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="sales"  fill="var(--color-primary)" radius={[6, 6, 0, 0]} name="Sales (₹)" />
              <Bar dataKey="orders" fill="var(--color-secondary)" radius={[6, 6, 0, 0]} name="Orders" />
            </BarChart>
          ) : (
            <LineChart data={sortedData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} style={{ fontSize: '0.8rem' }} />
              <YAxis axisLine={false} tickLine={false} style={{ fontSize: '0.8rem' }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line type="monotone" dataKey="sales"  stroke="var(--color-primary)"   strokeWidth={3} dot={{ r: 5, fill: 'var(--color-primary)' }}   name="Sales (₹)" />
              <Line type="monotone" dataKey="orders" stroke="var(--color-secondary)" strokeWidth={3} dot={{ r: 5, fill: 'var(--color-secondary)' }} name="Orders" />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
