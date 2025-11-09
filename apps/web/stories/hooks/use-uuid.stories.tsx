import type { Meta, StoryObj } from '@storybook/nextjs';
import { useUUID } from '@vdailyapp/ui';
import React from 'react';

export function UUIDDemo() {
  const uuid = useUUID();
  return (
    <div>
      <h3>Generated UUID:</h3>
      <p>{uuid}</p>
    </div>
  );
}

const meta: Meta<typeof UUIDDemo> = {
  title: 'Hooks/useUUID',
  component: UUIDDemo,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
