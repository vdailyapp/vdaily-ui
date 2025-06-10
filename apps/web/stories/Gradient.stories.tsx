import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Gradient } from '@vdailyapp/ui';

const meta: Meta<typeof Gradient> = {
  title: 'Components/Gradient',
  component: Gradient,
  argTypes: {
    from: { control: 'color' },
    to: { control: 'color' },
    direction: {
      control: 'text',
      defaultValue: 'to right',
      description: 'CSS gradient direction e.g. "to right", "to bottom", "45deg"',
    },
    children: { control: 'text' },
  },
};
export default meta;

type Story = StoryObj<typeof Gradient>;

export const Basic: Story = {
  args: {
    from: '#ff7e5f',
    to: '#feb47b',
    direction: 'to right',
    children: <div style={{ color: '#fff', padding: 32, fontSize: 24 }}>Gradient Background</div>,
  },
};

export const Vertical: Story = {
  args: {
    from: '#43cea2',
    to: '#185a9d',
    direction: 'to bottom',
    children: <div style={{ color: '#fff', padding: 32, fontSize: 24 }}>Vertical Gradient</div>,
  },
};

export const Angle: Story = {
  args: {
    from: '#e96443',
    to: '#904e95',
    direction: '135deg',
    children: <div style={{ color: '#fff', padding: 32, fontSize: 24 }}>135° Angle Gradient</div>,
  },
};
