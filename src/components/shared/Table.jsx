import React from 'react';
import './styles/Table.css';

const Table = ({
  columns,
  data,
  onRowClick,
  emptyMessage = 'No data available',
  loading = false,
  className = '',
  striped = false
}) => {
  return (
    <div className={`table-container ${className}`}>
      <table className={`table ${striped ? 'table-striped' : ''}`}>
        <thead className="table-header">
          <tr>
            {columns.map((column, index) => (
              <th key={index} style={{ width: column.width, textAlign: column.align || 'left' }}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="table-body">
          {loading ? (
            <tr>
              <td colSpan={columns.length} className="table-loading">
                <div className="loading-spinner"></div>
                <span>Loading data...</span>
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="table-empty">
                <div className="empty-state">
                  <span className="empty-icon">📊</span>
                  <p>{emptyMessage}</p>
                </div>
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr 
                key={rowIndex} 
                className={`table-row ${onRowClick ? 'table-row-clickable' : ''}`}
                onClick={() => onRowClick && onRowClick(row)}
              >
                {columns.map((column, colIndex) => (
                  <td key={colIndex} style={{ textAlign: column.align || 'left' }}>
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;