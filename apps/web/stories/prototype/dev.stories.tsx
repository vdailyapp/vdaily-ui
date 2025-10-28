import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export default {};

export const PortfolioManager = () => {
  // Mock data for portfolio summary
  const [portfolioSummary] = useState({
    totalValue: 125430.75,
    dayChange: 1.2,
    dayChangeValue: 1480.32,
    monthChange: 5.7,
    yearChange: 12.4,
  });

  // Mock data for asset allocation
  const [assetAllocation] = useState([
    { name: 'Stocks', value: 65 },
    { name: 'Bonds', value: 20 },
    { name: 'Crypto', value: 10 },
    { name: 'Real Estate', value: 5 },
  ]);

  const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#ec4899'];

  // Mock data for holdings
  const [holdings] = useState([
    {
      id: 1,
      name: 'Apple Inc.',
      symbol: 'AAPL',
      shares: 15,
      avgPrice: 145.32,
      currentPrice: 172.35,
      value: 2585.25,
      change: 18.6,
    },
    {
      id: 2,
      name: 'Microsoft Corp.',
      symbol: 'MSFT',
      shares: 8,
      avgPrice: 280.45,
      currentPrice: 332.18,
      value: 2657.44,
      change: 18.4,
    },
    {
      id: 3,
      name: 'Amazon.com Inc.',
      symbol: 'AMZN',
      shares: 5,
      avgPrice: 3200.5,
      currentPrice: 3185.2,
      value: 15926.0,
      change: -0.5,
    },
    {
      id: 4,
      name: 'Tesla Inc.',
      symbol: 'TSLA',
      shares: 12,
      avgPrice: 750.25,
      currentPrice: 815.6,
      value: 9787.2,
      change: 8.7,
    },
    {
      id: 5,
      name: 'Alphabet Inc.',
      symbol: 'GOOGL',
      shares: 7,
      avgPrice: 2400.75,
      currentPrice: 2725.3,
      value: 19077.1,
      change: 13.5,
    },
  ]);

  // Mock data for transaction history
  const [transactions] = useState([
    {
      id: 1,
      type: 'Buy',
      symbol: 'AAPL',
      shares: 5,
      price: 165.4,
      date: '2023-06-15',
      value: 827.0,
    },
    {
      id: 2,
      type: 'Sell',
      symbol: 'MSFT',
      shares: 2,
      price: 325.1,
      date: '2023-06-10',
      value: 650.2,
    },
    {
      id: 3,
      type: 'Buy',
      symbol: 'TSLA',
      shares: 3,
      price: 780.5,
      date: '2023-06-05',
      value: 2341.5,
    },
    {
      id: 4,
      type: 'Buy',
      symbol: 'GOOGL',
      shares: 2,
      price: 2700.25,
      date: '2023-05-28',
      value: 5400.5,
    },
    {
      id: 5,
      type: 'Buy',
      symbol: 'AAPL',
      shares: 10,
      price: 145.32,
      date: '2023-05-15',
      value: 1453.2,
    },
  ]);

  // Mock data for performance chart
  const [performanceData] = useState([
    { month: 'Jan', value: 110000 },
    { month: 'Feb', value: 112000 },
    { month: 'Mar', value: 115000 },
    { month: 'Apr', value: 118000 },
    { month: 'May', value: 122000 },
    { month: 'Jun', value: 125430 },
  ]);

  // State for sorting
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(
    null,
  );

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedHoldings = [...holdings];
  if (sortConfig !== null) {
    sortedHoldings.sort((a, b) => {
      if (a[sortConfig.key as keyof typeof a] < b[sortConfig.key as keyof typeof b]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key as keyof typeof a] > b[sortConfig.key as keyof typeof b]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-col justify-between md:flex-row md:items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Portfolio Manager</h1>
              <p className="mt-2 text-gray-600">Track and manage your investment portfolio</p>
            </div>
            <div className="mt-4 flex items-center space-x-4 md:mt-0">
              <div className="text-right">
                <p className="font-medium text-gray-900">John Doe</p>
                <p className="text-sm text-gray-600">Premium Account</p>
              </div>
              <div className="h-12 w-12 rounded-xl border-2 border-dashed bg-gray-200" />
            </div>
          </div>
        </header>

        {/* Portfolio Summary */}
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="mb-1 text-sm font-medium text-gray-500">Total Portfolio Value</h3>
            <p className="text-2xl font-bold text-gray-900">
              $
              {portfolioSummary.totalValue.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="mb-1 text-sm font-medium text-gray-500">Today's Change</h3>
            <p className="text-2xl font-bold text-green-500">
              +$
              {portfolioSummary.dayChangeValue.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{' '}
              ({portfolioSummary.dayChange}%)
            </p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="mb-1 text-sm font-medium text-gray-500">Monthly Change</h3>
            <p className="text-2xl font-bold text-green-500">{portfolioSummary.monthChange}%</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="mb-1 text-sm font-medium text-gray-500">Annual Change</h3>
            <p className="text-2xl font-bold text-green-500">{portfolioSummary.yearChange}%</p>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Asset Allocation Chart */}
          <div className="rounded-xl bg-white p-6 shadow lg:col-span-1">
            <h2 className="mb-4 text-lg font-bold text-gray-900">Asset Allocation</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={assetAllocation}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {assetAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, 'Allocation']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Performance Chart */}
          <div className="rounded-xl bg-white p-6 shadow lg:col-span-2">
            <h2 className="mb-4 text-lg font-bold text-gray-900">Portfolio Performance</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={performanceData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `$${value / 1000}k`} />
                  <Tooltip
                    formatter={(value) => [`$${Number(value).toLocaleString('en-US')}`, 'Value']}
                  />
                  <Legend />
                  <Bar dataKey="value" name="Portfolio Value" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Holdings Table */}
        <div className="mb-8 rounded-xl bg-white shadow">
          <div className="p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Your Holdings</h2>
              <button className="rounded-lg bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600">
                Add Asset
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      className="cursor-pointer px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                      onClick={() => handleSort('name')}
                    >
                      Asset
                    </th>
                    <th
                      className="cursor-pointer px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                      onClick={() => handleSort('shares')}
                    >
                      Shares
                    </th>
                    <th
                      className="cursor-pointer px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                      onClick={() => handleSort('avgPrice')}
                    >
                      Avg. Price
                    </th>
                    <th
                      className="cursor-pointer px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                      onClick={() => handleSort('currentPrice')}
                    >
                      Current Price
                    </th>
                    <th
                      className="cursor-pointer px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                      onClick={() => handleSort('value')}
                    >
                      Value
                    </th>
                    <th
                      className="cursor-pointer px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                      onClick={() => handleSort('change')}
                    >
                      Change
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {sortedHoldings.map((holding) => (
                    <tr key={holding.id}>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="flex items-center">
                          <div className="h-10 w-10 flex-shrink-0 rounded-xl border-2 border-dashed bg-gray-200" />
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{holding.name}</div>
                            <div className="text-sm text-gray-500">{holding.symbol}</div>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                        {holding.shares}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                        ${holding.avgPrice.toFixed(2)}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                        ${holding.currentPrice.toFixed(2)}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                        $
                        {holding.value.toLocaleString('en-US', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <span
                          className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                            holding.change >= 0
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {holding.change >= 0 ? '+' : ''}
                          {holding.change}%
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm font-medium">
                        <button className="mr-3 text-blue-600 hover:text-blue-900">Buy</button>
                        <button className="text-red-600 hover:text-red-900">Sell</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div className="rounded-xl bg-white shadow">
          <div className="p-6">
            <h2 className="mb-4 text-lg font-bold text-gray-900">Recent Transactions</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Asset
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Shares
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {transactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td className="whitespace-nowrap px-6 py-4">
                        <span
                          className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                            transaction.type === 'Buy'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {transaction.type}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                        {transaction.symbol}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                        {transaction.shares}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                        ${transaction.price.toFixed(2)}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                        {transaction.date}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                        $
                        {transaction.value.toLocaleString('en-US', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
