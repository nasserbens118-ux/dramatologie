import React from 'react';

interface Column<T> {
  key: string;
  header: string | React.ReactNode;
  render?: (item: T) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  keyExtractor: (item: T) => string;
  onRowClick?: (item: T) => void;
  emptyState?: React.ReactNode;
}

export function DataTable<T>({ data, columns, keyExtractor, onRowClick, emptyState }: DataTableProps<T>) {
  if (data.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div className="saas-card" style={{ overflowX: 'auto', padding: 0 }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
        <thead style={{ background: 'var(--bg-tertiary)' }}>
          <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
            {columns.map((col, idx) => (
              <th 
                key={col.key || idx} 
                style={{ 
                  padding: '0.85rem 1.25rem', 
                  textAlign: col.align || 'left',
                  color: 'var(--text-secondary)',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  fontSize: '0.75rem',
                  letterSpacing: '0.5px',
                  width: col.width
                }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr 
              key={keyExtractor(item)} 
              onClick={() => onRowClick?.(item)}
              style={{ 
                borderBottom: '1px solid var(--border-color)',
                cursor: onRowClick ? 'pointer' : 'default',
                transition: 'background-color 0.15s ease'
              }}
              onMouseEnter={(e) => onRowClick && (e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)')}
              onMouseLeave={(e) => onRowClick && (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              {columns.map((col, idx) => (
                <td 
                  key={col.key || idx} 
                  style={{ 
                    padding: '1rem 1.25rem', 
                    textAlign: col.align || 'left',
                    color: 'var(--text-primary)'
                  }}
                >
                  {col.render ? col.render(item) : String((item as any)[col.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
