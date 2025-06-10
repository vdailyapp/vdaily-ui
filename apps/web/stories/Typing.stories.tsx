import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Typing } from '@vdailyapp/ui';

const meta: Meta<typeof Typing> = {
  title: 'Components/Typing',
  component: Typing,
  argTypes: {
    text: { control: 'text' },
    speed: { control: 'number', defaultValue: 50 },
    cursor: { control: 'boolean', defaultValue: true },
  },
};
export default meta;

type Story = StoryObj<typeof Typing>;

export const Basic: Story = {
  args: {
    text: 'Hello, world! 👋',
    speed: 70,
    cursor: true,
  },
};

export const Fast: Story = {
  args: {
    text: 'Typing fast...',
    speed: 20,
    cursor: true,
  },
};

export const NoCursor: Story = {
  args: {
    text: 'No blinking cursor here.',
    speed: 60,
    cursor: false,
  },
};

export const LongText: Story = {
  args: {
    text: 'This is a longer text example to demonstrate the typing effect with Emotion and React.',
    speed: 40,
    cursor: true,
  },
};
