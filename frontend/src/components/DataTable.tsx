import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

interface Column {
  key: string;
  label: string;
  sortable?: boolean;
}

interface DataTableProps {
  title: string;
  columns: Column[];
  data: any[];
}

// Sorting emoji guide
const SORT_EMOJIS = {
  none: '↕️',   // not sorted
  asc:  '⬆️',   // sorted ascending (low → high)
  desc: '⬇️',   // sorted descending (high → low)
};

const PAGE_SIZE_OPTIONS = [10, 15, 20, 25, 30, 40, 45, 50];

const DataTable: React.FC<DataTableProps> = ({ title, columns, data }) => {
  const [searchTerm, setSearchTerm]     = useState('');
  const [sortConfig, setSortConfig]     = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  const [currentPage, setCurrentPage]   = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // ── Search ──────────────────────────────────────────────────────────────────
  const filteredData = data.filter(item =>
    Object.values(item).some(val =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // ── Sort ────────────────────────────────────────────────────────────────────
  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig) return 0;
    const { key, direction } = sortConfig;
    if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
    if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
    return 0;
  });

  // ── Pagination ──────────────────────────────────────────────────────────────
  const totalPages   = Math.max(1, Math.ceil(sortedData.length / itemsPerPage));
  const safePage     = Math.min(currentPage, totalPages);
  const paginatedData = sortedData.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
    setCurrentPage(1);
  };

  const getSortEmoji = (key: string) => {
    if (!sortConfig || sortConfig.key !== key) return SORT_EMOJIS.none;
    return sortConfig.direction === 'asc' ? SORT_EMOJIS.asc : SORT_EMOJIS.desc;
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  // ── Exports ─────────────────────────────────────────────────────────────────
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setTextColor(79, 70, 229);
    doc.text(`ShopSphere`, 14, 18);
    doc.setFontSize(12);
    doc.setTextColor(100, 116, 139);
    doc.text(`Report: ${title}`, 14, 26);
    doc.setFontSize(9);
    doc.text(`Generated: ${new Date().toLocaleString('en-IN')}`, 14, 32);

    autoTable(doc, {
      head: [columns.map(col => col.label)],
      body: sortedData.map(item => columns.map(col => item[col.key])),
      startY: 38,
      theme: 'grid',
      styles: { fontSize: 9, cellPadding: 4 },
      headStyles: { fillColor: [79, 70, 229], textColor: 255, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [248, 250, 252] },
    });

    doc.save(`${title.replace(/\s+/g, '_').toLowerCase()}_report.pdf`);
  };

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(sortedData);
    const workbook  = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');
    XLSX.writeFile(workbook, `${title.replace(/\s+/g, '_').toLowerCase()}_report.xlsx`);
  };

  // ── Shared button style ──────────────────────────────────────────────────────
  const actionBtnStyle: React.CSSProperties = {
    padding: '10px 20px',
    height: 44,
    borderRadius: 8,
    border: '1.5px solid var(--color-border)',
    background: '#fff',
    color: 'var(--color-text-main)',
    fontWeight: 600,
    fontSize: '0.9rem',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    transition: 'all 0.2s',
    whiteSpace: 'nowrap' as const,
  };

  return (
    <div className="card">

      {/* ── Top Bar ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>

        {/* Title */}
        <h2 style={{ flex: '0 0 auto', fontSize: '1.2rem', fontWeight: 700 }}>{title}</h2>

        {/* Search — larger */}
        <div style={{
          flex: '1 1 300px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          background: '#f8fafc',
          border: '1.5px solid var(--color-border)',
          borderRadius: 8,
          padding: '0 16px',
          height: 44,
          minWidth: 220,
        }}>
          <span style={{ fontSize: '1.1rem' }}>🔍</span>
          <input
            type="text"
            placeholder="Search records..."
            value={searchTerm}
            onChange={handleSearch}
            style={{
              border: 'none',
              background: 'transparent',
              outline: 'none',
              width: '100%',
              fontSize: '0.95rem',
              fontFamily: 'inherit',
            }}
          />
          {searchTerm && (
            <span
              style={{ cursor: 'pointer', color: '#94a3b8', fontSize: '1rem' }}
              onClick={() => { setSearchTerm(''); setCurrentPage(1); }}
            >✕</span>
          )}
        </div>

        {/* Page size dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>📄 Rows:</span>
          <select
            value={itemsPerPage}
            onChange={handlePageSizeChange}
            style={{
              padding: '0 12px',
              height: 44,
              borderRadius: 8,
              border: '1.5px solid var(--color-border)',
              background: '#fff',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              outline: 'none',
              fontFamily: 'inherit',
              color: 'var(--color-text-main)',
            }}
          >
            {PAGE_SIZE_OPTIONS.map(n => (
              <option key={n} value={n}>{n} per page</option>
            ))}
          </select>
        </div>

        {/* Export buttons */}
        <button
          style={{ ...actionBtnStyle }}
          onClick={exportExcel}
          onMouseEnter={e => { e.currentTarget.style.background = '#f1f5f9'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#fff'; }}
        >
          <Download size={16} /> Excel
        </button>
        <button
          style={{ ...actionBtnStyle, background: 'var(--color-primary)', color: '#fff', border: 'none', boxShadow: '0 4px 12px rgba(79,70,229,0.3)' }}
          onClick={exportPDF}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-primary-dark)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--color-primary)'; }}
        >
          <Download size={16} /> PDF
        </button>
      </div>

      {/* Sorting hint */}
      <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginBottom: 12, display: 'flex', gap: 16 }}>
        <span>↕️ Click column to sort</span>
        <span>⬆️ Ascending (low → high)</span>
        <span>⬇️ Descending (high → low)</span>
        {sortConfig && (
          <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
            ✅ Sorted by: <strong>{columns.find(c => c.key === sortConfig.key)?.label}</strong> {sortConfig.direction === 'asc' ? '⬆️' : '⬇️'}
          </span>
        )}
      </div>

      {/* ── Table ── */}
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map(col => (
                <th
                  key={col.key}
                  onClick={() => col.sortable !== false && handleSort(col.key)}
                  style={{ cursor: col.sortable !== false ? 'pointer' : 'default', userSelect: 'none' }}
                  title={col.sortable !== false ? `Click to sort by ${col.label}` : ''}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {col.label}
                    {col.sortable !== false && (
                      <span style={{ fontSize: '0.9rem' }}>{getSortEmoji(col.key)}</span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row, idx) => (
                <tr key={idx}>
                  {columns.map(col => (
                    <td key={col.key}>{row[col.key]}</td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} style={{ textAlign: 'center', padding: '40px', color: 'var(--color-text-muted)' }}>
                  🔎 No records found{searchTerm ? ` for "${searchTerm}"` : ''}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ── Pagination Footer ── */}
      <div className="flex-between" style={{ marginTop: 20, flexWrap: 'wrap', gap: 12 }}>
        <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
          📊 Showing <strong>{Math.min((safePage - 1) * itemsPerPage + 1, sortedData.length)}</strong> –{' '}
          <strong>{Math.min(safePage * itemsPerPage, sortedData.length)}</strong> of{' '}
          <strong>{sortedData.length}</strong> entries
          {searchTerm && ` (filtered from ${data.length} total)`}
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            onClick={() => setCurrentPage(1)}
            disabled={safePage === 1}
            style={{ ...actionBtnStyle, padding: '6px 10px', height: 36, fontSize: '0.8rem', opacity: safePage === 1 ? 0.4 : 1 }}
          >«</button>
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={safePage === 1}
            style={{ ...actionBtnStyle, padding: '6px 12px', height: 36, opacity: safePage === 1 ? 0.4 : 1 }}
          >‹ Prev</button>

          {/* Page numbers */}
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const page = Math.max(1, Math.min(totalPages - 4, safePage - 2)) + i;
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                style={{
                  ...actionBtnStyle,
                  padding: '6px 12px',
                  height: 36,
                  background: page === safePage ? 'var(--color-primary)' : '#fff',
                  color: page === safePage ? '#fff' : 'var(--color-text-main)',
                  border: page === safePage ? 'none' : '1.5px solid var(--color-border)',
                  boxShadow: page === safePage ? '0 2px 8px rgba(79,70,229,0.3)' : 'none',
                }}
              >{page}</button>
            );
          })}

          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
            style={{ ...actionBtnStyle, padding: '6px 12px', height: 36, opacity: safePage === totalPages ? 0.4 : 1 }}
          >Next ›</button>
          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={safePage === totalPages}
            style={{ ...actionBtnStyle, padding: '6px 10px', height: 36, fontSize: '0.8rem', opacity: safePage === totalPages ? 0.4 : 1 }}
          >»</button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
