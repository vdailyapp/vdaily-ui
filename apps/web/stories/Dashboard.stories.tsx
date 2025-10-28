import type { Meta, StoryObj } from '@storybook/nextjs';
import { Dashboard } from '@vdailyapp/ui';
import { useState } from 'react';

type ComponentMeta = Meta<typeof Dashboard>;
type ComponentStory = StoryObj<typeof Dashboard>;

const meta: ComponentMeta = {
  title: 'UI/Dashboard',
  component: Dashboard,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    layout: [
      { i: 'a', x: 0, y: 0, w: 1, h: 2 },
      { i: 'b', x: 1, y: 0, w: 3, h: 2 },
      { i: 'c', x: 4, y: 0, w: 1, h: 2 },
    ],
    cols: 12,
    rowHeight: 30,
  },
  render: (args) => (
    <Dashboard {...args}>
      <div key="a" className="rounded bg-blue-100 p-4">
        <h3 className="font-bold">Widget A</h3>
        <p>Content for widget A</p>
      </div>
      <div key="b" className="rounded bg-green-100 p-4">
        <h3 className="font-bold">Widget B</h3>
        <p>Content for widget B</p>
      </div>
      <div key="c" className="rounded bg-purple-100 p-4">
        <h3 className="font-bold">Widget C</h3>
        <p>Content for widget C</p>
      </div>
    </Dashboard>
  ),
};

export const WithCards: ComponentStory = {
  args: {
    layout: [
      { i: 'card1', x: 0, y: 0, w: 4, h: 3 },
      { i: 'card2', x: 4, y: 0, w: 4, h: 3 },
      { i: 'card3', x: 8, y: 0, w: 4, h: 3 },
      { i: 'card4', x: 0, y: 3, w: 6, h: 4 },
      { i: 'card5', x: 6, y: 3, w: 6, h: 4 },
    ],
    cols: 12,
    rowHeight: 50,
  },
  render: (args) => (
    <Dashboard {...args}>
      <div key="card1" className="rounded border bg-white p-4 shadow">
        <h3 className="mb-2 text-lg font-bold">Total Users</h3>
        <p className="text-3xl font-bold text-blue-600">1,234</p>
      </div>
      <div key="card2" className="rounded border bg-white p-4 shadow">
        <h3 className="mb-2 text-lg font-bold">Revenue</h3>
        <p className="text-3xl font-bold text-green-600">$45,678</p>
      </div>
      <div key="card3" className="rounded border bg-white p-4 shadow">
        <h3 className="mb-2 text-lg font-bold">Active Sessions</h3>
        <p className="text-3xl font-bold text-purple-600">567</p>
      </div>
      <div key="card4" className="rounded border bg-white p-4 shadow">
        <h3 className="mb-2 text-lg font-bold">Recent Activity</h3>
        <ul className="space-y-1 text-sm">
          <li>User John logged in</li>
          <li>New order #1234</li>
          <li>Payment processed</li>
        </ul>
      </div>
      <div key="card5" className="rounded border bg-white p-4 shadow">
        <h3 className="mb-2 text-lg font-bold">Performance</h3>
        <p className="text-sm text-gray-600">System running smoothly</p>
      </div>
    </Dashboard>
  ),
};

export const StaticLayout: ComponentStory = {
  args: {
    layout: [
      { i: 'a', x: 0, y: 0, w: 4, h: 2, static: true },
      { i: 'b', x: 4, y: 0, w: 4, h: 2 },
      { i: 'c', x: 8, y: 0, w: 4, h: 2 },
    ],
    cols: 12,
    rowHeight: 50,
    isDraggable: true,
    isResizable: true,
  },
  render: (args) => (
    <Dashboard {...args}>
      <div key="a" className="rounded bg-gray-200 p-4">
        <h3 className="font-bold">Static Widget (cannot move)</h3>
        <p className="text-sm text-gray-600">This widget is static</p>
      </div>
      <div key="b" className="rounded bg-blue-100 p-4">
        <h3 className="font-bold">Draggable Widget B</h3>
        <p className="text-sm">You can move me around!</p>
      </div>
      <div key="c" className="rounded bg-green-100 p-4">
        <h3 className="font-bold">Draggable Widget C</h3>
        <p className="text-sm">You can move me too!</p>
      </div>
    </Dashboard>
  ),
};

export const Interactive: ComponentStory = {
  render: () => {
    const [layout, setLayout] = useState([
      { i: 'a', x: 0, y: 0, w: 3, h: 2 },
      { i: 'b', x: 3, y: 0, w: 3, h: 2 },
      { i: 'c', x: 6, y: 0, w: 3, h: 2 },
      { i: 'd', x: 9, y: 0, w: 3, h: 2 },
    ]);

    return (
      <div>
        <h2 className="mb-4 text-xl font-bold">Interactive Dashboard</h2>
        <p className="mb-4 text-sm text-gray-600">
          Drag and resize the widgets below. Layout changes are logged to the console.
        </p>
        <Dashboard
          layout={layout}
          cols={12}
          rowHeight={50}
          onLayoutChange={(newLayout) => {
            console.log('Layout changed:', newLayout);
            setLayout(newLayout);
          }}
        >
          <div key="a" className="rounded border-2 border-blue-300 bg-blue-50 p-4">
            <h3 className="font-bold text-blue-700">Widget A</h3>
            <p className="text-sm">Drag me!</p>
          </div>
          <div key="b" className="rounded border-2 border-green-300 bg-green-50 p-4">
            <h3 className="font-bold text-green-700">Widget B</h3>
            <p className="text-sm">Resize me!</p>
          </div>
          <div key="c" className="rounded border-2 border-purple-300 bg-purple-50 p-4">
            <h3 className="font-bold text-purple-700">Widget C</h3>
            <p className="text-sm">Move me around!</p>
          </div>
          <div key="d" className="rounded border-2 border-orange-300 bg-orange-50 p-4">
            <h3 className="font-bold text-orange-700">Widget D</h3>
            <p className="text-sm">I'm interactive too!</p>
          </div>
        </Dashboard>
      </div>
    );
  },
};

export const ReadOnlyDashboard: ComponentStory = {
  args: {
    layout: [
      { i: 'a', x: 0, y: 0, w: 6, h: 3 },
      { i: 'b', x: 6, y: 0, w: 6, h: 3 },
      { i: 'c', x: 0, y: 3, w: 12, h: 2 },
    ],
    cols: 12,
    rowHeight: 40,
    isDraggable: false,
    isResizable: false,
  },
  render: (args) => (
    <Dashboard {...args}>
      <div key="a" className="rounded bg-slate-100 p-4">
        <h3 className="font-bold">Read-Only Widget A</h3>
        <p className="text-sm text-gray-600">This dashboard is read-only</p>
      </div>
      <div key="b" className="rounded bg-slate-100 p-4">
        <h3 className="font-bold">Read-Only Widget B</h3>
        <p className="text-sm text-gray-600">Widgets cannot be moved or resized</p>
      </div>
      <div key="c" className="rounded bg-slate-100 p-4">
        <h3 className="font-bold">Read-Only Widget C</h3>
        <p className="text-sm text-gray-600">Perfect for displaying static data</p>
      </div>
    </Dashboard>
  ),
};
