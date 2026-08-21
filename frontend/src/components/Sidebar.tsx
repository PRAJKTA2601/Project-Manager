import React, { useEffect, useState, useCallback } from 'react';
import { NavLink } from 'react-router-dom';
import apiClient from '../api/client';
import * as Icons from 'lucide-react';

interface SubMenu {
  id: number;
  title: string;
  url: string;
  order: number;
}

interface Menu {
  id: number;
  title: string;
  url: string;
  icon: string;
  order: number;
  submenus: SubMenu[];
}

const DynamicIcon = ({ name }: { name: string }) => {
  // @ts-ignore
  const IconComponent = Icons[name] || Icons.Circle;
  return <IconComponent size={20} />;
};

const Sidebar: React.FC = () => {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [openMenus, setOpenMenus] = useState<number[]>([]);

  const fetchMenus = useCallback(() => {
    apiClient.get('menus/')
      .then(response => {
        setMenus(response.data);
        setLastUpdated(new Date());
      })
      .catch(error => console.error('Error fetching menus:', error))
      .finally(() => setLoading(false));
  }, []);

  // Fetch on mount
  useEffect(() => {
    fetchMenus();
  }, [fetchMenus]);

  // Auto-refresh every 10 seconds — any insert via SQLite/shell reflects automatically
  useEffect(() => {
    const interval = setInterval(() => {
      fetchMenus();
    }, 10000);
    return () => clearInterval(interval);
  }, [fetchMenus]);

  const toggleMenu = (id: number) => {
    setOpenMenus(prev =>
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <Icons.ShoppingBag size={28} color="var(--color-primary)" />
        ShopSphere
      </div>

      {/* Manual Refresh Button */}
      <div style={{ padding: '0 12px 12px' }}>
        <button
          onClick={() => { setLoading(true); fetchMenus(); }}
          style={{
            width: '100%',
            padding: '8px 12px',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '8px',
            color: '#94a3b8',
            cursor: 'pointer',
            fontSize: '0.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.2s'
          }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.14)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
        >
          <Icons.RefreshCw size={14} />
          Refresh Menu
          {lastUpdated && (
            <span style={{ marginLeft: 'auto', fontSize: '0.7rem' }}>
              {lastUpdated.toLocaleTimeString()}
            </span>
          )}
        </button>
      </div>

      <div className="sidebar-menu">
        {loading ? (
          <div className="loader-container" style={{ padding: 20 }}>
            <div className="loader" style={{ width: 20, height: 20, borderWidth: 2 }} />
          </div>
        ) : menus.length === 0 ? (
          <div style={{ padding: '20px 16px', color: '#94a3b8', fontSize: '0.85rem', textAlign: 'center' }}>
            No menus found.<br />Add them via Django shell or SQLite CLI.
          </div>
        ) : (
          menus.map(menu => (
            <div key={menu.id}>
              {/* If menu has submenus, make it a toggle. If not, navigate directly. */}
              {menu.submenus && menu.submenus.length > 0 ? (
                <>
                  <div
                    className="menu-item"
                    onClick={() => toggleMenu(menu.id)}
                    style={{ justifyContent: 'space-between', cursor: 'pointer' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      {menu.icon && <DynamicIcon name={menu.icon} />}
                      <span>{menu.title}</span>
                    </div>
                    <Icons.ChevronDown
                      size={16}
                      style={{
                        transform: openMenus.includes(menu.id) ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s'
                      }}
                    />
                  </div>
                  {openMenus.includes(menu.id) && (
                    <div className="submenu">
                      {menu.submenus.map(sub => (
                        <NavLink
                          key={sub.id}
                          to={sub.url || '#'}
                          className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}
                        >
                          <Icons.Dot size={20} />
                          <span>{sub.title}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <NavLink
                  to={menu.url || '#'}
                  className={({ isActive }) => `menu-item ${isActive && menu.url ? 'active' : ''}`}
                >
                  {menu.icon && <DynamicIcon name={menu.icon} />}
                  <span>{menu.title}</span>
                </NavLink>
              )}
            </div>
          ))
        )}
      </div>

      <div style={{ padding: '16px', borderTop: '1px solid rgba(255,255,255,0.08)', fontSize: '0.7rem', color: '#475569', textAlign: 'center' }}>
        Auto-refreshes every 10s
      </div>
    </div>
  );
};

export default Sidebar;
