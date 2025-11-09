import type { Meta, StoryObj } from '@storybook/nextjs';
import { useWindowPosition } from '@vdailyapp/ui';
import React from 'react';

const WindowPositionDemo = () => {
  const { x, y } = useWindowPosition();

  return (
    <div className="max-w-md p-4">
      <h3 className="mb-4 text-lg font-semibold">Window Position Tracker</h3>

      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700">X Position:</span>
            <span className="rounded bg-white px-2 py-1 font-mono text-sm text-gray-900">
              {x}px
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700">Y Position:</span>
            <span className="rounded bg-white px-2 py-1 font-mono text-sm text-gray-900">
              {y}px
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-3">
        <p className="text-sm text-blue-800">
          <strong>How it works:</strong> This hook tracks the browser window's position on the
          screen. Try moving or resizing your browser window to see the coordinates update in
          real-time.
        </p>
      </div>

      <div className="mt-4 text-xs text-gray-500">
        <p>
          <strong>Hook:</strong> useWindowPosition()
        </p>
        <p>
          <strong>Returns:</strong> {'{ x: number, y: number }'}
        </p>
        <p>
          <strong>Events:</strong> Listens to 'resize' and 'mousemove' events
        </p>
      </div>
    </div>
  );
};

const meta: Meta<typeof WindowPositionDemo> = {
  title: 'Hooks/useWindowPosition',
  component: WindowPositionDemo,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithCustomStyling: Story = {
  render: () => {
    const { x, y } = useWindowPosition();

    return (
      <div className="relative min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-8">
        <div className="absolute right-4 top-4 rounded-lg bg-white p-4 shadow-lg">
          <h4 className="mb-2 font-semibold text-gray-800">Window Position</h4>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span>X:</span>
              <span className="font-mono font-bold text-purple-600">{x}</span>
            </div>
            <div className="flex justify-between">
              <span>Y:</span>
              <span className="font-mono font-bold text-blue-600">{y}</span>
            </div>
          </div>
        </div>

        <div className="flex h-full items-center justify-center">
          <div className="text-center">
            <h2 className="mb-4 text-2xl font-bold text-gray-800">Move Your Browser Window</h2>
            <p className="text-gray-600">
              The coordinates in the top-right corner will update as you move or resize the window.
            </p>
          </div>
        </div>
      </div>
    );
  },
};
