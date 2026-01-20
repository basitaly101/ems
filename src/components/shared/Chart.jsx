import React from 'react';
import './styles/Chart.css';

const Chart = ({ type = 'bar', data, labels, height = 200, colors }) => {
  const chartColors = colors || ['#4361ee', '#3a0ca3', '#7209b7', '#f72585', '#4cc9f0'];
  
  const renderBarChart = () => {
    const maxValue = Math.max(...data);
    
    return (
      <div className="chart-bar-container" style={{ height: `${height}px` }}>
        {data.map((value, index) => (
          <div key={index} className="chart-bar-group">
            <div 
              className="chart-bar"
              style={{
                height: `${(value / maxValue) * 100}%`,
                backgroundColor: chartColors[index % chartColors.length]
              }}
              title={`${labels[index]}: ${value}`}
            >
              <span className="chart-bar-value">{value}</span>
            </div>
            <div className="chart-bar-label">{labels[index]}</div>
          </div>
        ))}
      </div>
    );
  };

  const renderLineChart = () => {
    const maxValue = Math.max(...data);
    const points = data.map((value, index) => ({
      x: (index / (data.length - 1)) * 100,
      y: 100 - (value / maxValue) * 100
    }));

    const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

    return (
      <div className="chart-line-container" style={{ height: `${height}px` }}>
        <svg width="100%" height="100%">
          <path
            d={pathData}
            fill="none"
            stroke={chartColors[0]}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {points.map((point, index) => (
            <circle
              key={index}
              cx={point.x + '%'}
              cy={point.y + '%'}
              r="4"
              fill={chartColors[0]}
              stroke="var(--bg-card)"
              strokeWidth="2"
            />
          ))}
        </svg>
        <div className="chart-line-labels">
          {labels.map((label, index) => (
            <div key={index} className="chart-line-label">{label}</div>
          ))}
        </div>
      </div>
    );
  };

  const renderPieChart = () => {
    const total = data.reduce((sum, value) => sum + value, 0);
    let cumulativePercent = 0;

    return (
      <div className="chart-pie-container" style={{ height: `${height}px` }}>
        <svg width="100%" height="100%" viewBox="0 0 100 100">
          {data.map((value, index) => {
            const percent = (value / total) * 100;
            const startPercent = cumulativePercent;
            cumulativePercent += percent;
            
            return (
              <circle
                key={index}
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke={chartColors[index % chartColors.length]}
                strokeWidth="20"
                strokeDasharray={`${percent} ${100 - percent}`}
                strokeDashoffset={`${100 - startPercent}`}
                transform="rotate(-90 50 50)"
              />
            );
          })}
        </svg>
        <div className="chart-pie-center">
          <span className="chart-pie-total">{total}</span>
          <span className="chart-pie-label">Total</span>
        </div>
        <div className="chart-pie-legend">
          {labels.map((label, index) => (
            <div key={index} className="chart-pie-legend-item">
              <span 
                className="chart-pie-legend-color"
                style={{ backgroundColor: chartColors[index % chartColors.length] }}
              />
              <span className="chart-pie-legend-label">{label}</span>
              <span className="chart-pie-legend-value">{data[index]} ({((data[index] / total) * 100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderProgressChart = () => {
    return (
      <div className="chart-progress-container">
        {data.map((value, index) => (
          <div key={index} className="chart-progress-item">
            <div className="chart-progress-label">
              <span>{labels[index]}</span>
              <span>{value}%</span>
            </div>
            <div className="chart-progress-bar">
              <div 
                className="chart-progress-fill"
                style={{
                  width: `${value}%`,
                  background: `linear-gradient(90deg, ${chartColors[index % chartColors.length]}, ${
                    chartColors[(index + 1) % chartColors.length]
                  })`
                }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  };

  switch (type) {
    case 'line':
      return renderLineChart();
    case 'pie':
      return renderPieChart();
    case 'progress':
      return renderProgressChart();
    default:
      return renderBarChart();
  }
};

export default Chart;