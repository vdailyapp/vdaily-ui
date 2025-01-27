import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

export const Chart = ({
  data = [],
  type = 'line',
  width = '100%',
  height = 400,
  xDataKey = 'name',
  series = [{ dataKey: 'value', color: '#8884d8' }],
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  stackedBars = false,
}) => {
  const renderChart = () => {
    const commonProps = {
      width: '100%',
      height: height,
      data: data,
      margin: { top: 20, right: 30, left: 20, bottom: 5 },
    };

    switch (type) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" />}
            <XAxis dataKey={xDataKey} />
            <YAxis />
            {showTooltip && <Tooltip />}
            {showLegend && <Legend />}
            {series.map((item, index) => (
              <Line
                key={index}
                type="monotone"
                dataKey={item.dataKey}
                stroke={item.color}
                activeDot={{ r: 8 }}
              />
            ))}
          </LineChart>
        );

      case 'bar':
        return (
          <BarChart {...commonProps}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" />}
            <XAxis dataKey={xDataKey} />
            <YAxis />
            {showTooltip && <Tooltip />}
            {showLegend && <Legend />}
            {series.map((item, index) => (
              <Bar
                key={index}
                dataKey={item.dataKey}
                fill={item.color}
                stackId={stackedBars ? 'stack' : undefined}
              />
            ))}
          </BarChart>
        );

      case 'area':
        return (
          <AreaChart {...commonProps}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" />}
            <XAxis dataKey={xDataKey} />
            <YAxis />
            {showTooltip && <Tooltip />}
            {showLegend && <Legend />}
            {series.map((item, index) => (
              <Area
                key={index}
                type="monotone"
                dataKey={item.dataKey}
                fill={item.color}
                stroke={item.color}
                stackId={stackedBars ? 'stack' : undefined}
              />
            ))}
          </AreaChart>
        );

      default:
        return null;
    }
  };

  return (
    <div className="h-full w-full">
      <ResponsiveContainer width={width} height={height}>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
};

