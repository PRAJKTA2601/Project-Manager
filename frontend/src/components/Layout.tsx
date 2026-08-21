import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Bell, User, Search } from 'lucide-react';

const Layout: React.FC = () => {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <div className="topbar flex-between">
          <div className="search-bar" style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--color-bg-light)', padding: '8px 16px', borderRadius: 'var(--radius-full)' }}>
            <Search size={18} color="var(--color-text-muted)" />
            <input type="text" placeholder="Search anything..." style={{ border: 'none', background: 'transparent', outline: 'none', width: '250px' }} />
          </div>
          <div className="flex-between gap-4">
            <button className="btn" style={{ background: 'transparent', padding: '8px' }}>
              <Bell size={20} color="var(--color-text-muted)" />
            </button>
            <div className="flex-between gap-2" style={{ cursor: 'pointer' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                <User size={20} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Admin User</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Superadmin</span>
              </div>
            </div>
          </div>
        </div>
        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
