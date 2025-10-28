import { Dashboard } from '@vdailyapp/ui';
import '@vdailyapp/ui/styles.css';
import { useState } from 'react';
import type { Layout } from 'react-grid-layout';

export default function DashboardDemo() {
  const [layout, setLayout] = useState<Layout[]>([
    { i: 'stats1', x: 0, y: 0, w: 3, h: 2 },
    { i: 'stats2', x: 3, y: 0, w: 3, h: 2 },
    { i: 'stats3', x: 6, y: 0, w: 3, h: 2 },
    { i: 'stats4', x: 9, y: 0, w: 3, h: 2 },
    { i: 'chart1', x: 0, y: 2, w: 6, h: 4 },
    { i: 'chart2', x: 6, y: 2, w: 6, h: 4 },
    { i: 'activity', x: 0, y: 6, w: 12, h: 3 },
  ]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-4xl font-bold text-gray-800">Dashboard Component Demo</h1>

        <div className="mb-6 rounded-lg bg-white p-4 shadow">
          <h2 className="mb-2 text-xl font-semibold">Interactive Dashboard</h2>
          <p className="mb-4 text-gray-600">
            Try dragging and resizing the widgets below. The layout state is maintained in React
            state.
          </p>
        </div>

        <Dashboard
          layout={layout}
          cols={12}
          rowHeight={50}
          onLayoutChange={(newLayout) => {
            console.log('Layout changed:', newLayout);
            setLayout(newLayout);
          }}
          className="rounded-lg bg-white p-4 shadow"
        >
          <div
            key="stats1"
            className="flex flex-col items-center justify-center rounded-lg border-2 border-blue-200 bg-blue-50 p-4"
          >
            <h3 className="text-sm font-semibold text-blue-700">Total Users</h3>
            <p className="text-3xl font-bold text-blue-600">12,345</p>
          </div>

          <div
            key="stats2"
            className="flex flex-col items-center justify-center rounded-lg border-2 border-green-200 bg-green-50 p-4"
          >
            <h3 className="text-sm font-semibold text-green-700">Revenue</h3>
            <p className="text-3xl font-bold text-green-600">$98,765</p>
          </div>

          <div
            key="stats3"
            className="flex flex-col items-center justify-center rounded-lg border-2 border-purple-200 bg-purple-50 p-4"
          >
            <h3 className="text-sm font-semibold text-purple-700">Active Sessions</h3>
            <p className="text-3xl font-bold text-purple-600">1,234</p>
          </div>

          <div
            key="stats4"
            className="flex flex-col items-center justify-center rounded-lg border-2 border-orange-200 bg-orange-50 p-4"
          >
            <h3 className="text-sm font-semibold text-orange-700">Conversion Rate</h3>
            <p className="text-3xl font-bold text-orange-600">3.45%</p>
          </div>

          <div
            key="chart1"
            className="overflow-hidden rounded-lg border-2 border-gray-200 bg-white p-4"
          >
            <h3 className="mb-2 font-semibold text-gray-700">Sales Chart</h3>
            <div className="flex h-32 items-center justify-center bg-gray-100">
              <p className="text-gray-500">[Chart Placeholder]</p>
            </div>
          </div>

          <div
            key="chart2"
            className="overflow-hidden rounded-lg border-2 border-gray-200 bg-white p-4"
          >
            <h3 className="mb-2 font-semibold text-gray-700">User Analytics</h3>
            <div className="flex h-32 items-center justify-center bg-gray-100">
              <p className="text-gray-500">[Chart Placeholder]</p>
            </div>
          </div>

          <div
            key="activity"
            className="overflow-hidden rounded-lg border-2 border-gray-200 bg-white p-4"
          >
            <h3 className="mb-2 font-semibold text-gray-700">Recent Activity</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center">
                <span className="mr-2 h-2 w-2 rounded-full bg-green-500"></span>
                User john@example.com logged in
              </li>
              <li className="flex items-center">
                <span className="mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                New order #12345 created
              </li>
              <li className="flex items-center">
                <span className="mr-2 h-2 w-2 rounded-full bg-purple-500"></span>
                Payment processed for order #12344
              </li>
              <li className="flex items-center">
                <span className="mr-2 h-2 w-2 rounded-full bg-orange-500"></span>
                System backup completed
              </li>
            </ul>
          </div>
        </Dashboard>

        <div className="mt-8 rounded-lg bg-white p-4 shadow">
          <h3 className="mb-2 font-semibold">Current Layout State:</h3>
          <pre className="overflow-auto rounded bg-gray-100 p-2 text-xs">
            {JSON.stringify(layout, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
