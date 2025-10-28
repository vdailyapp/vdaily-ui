import type { Meta, StoryObj } from '@storybook/nextjs';

import { DateTimeInput } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof DateTimeInput>;
type ComponentStory = StoryObj<typeof DateTimeInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/DateTimeInput',
  component: DateTimeInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    onChange: (value) => console.log('DateTime selected:', value),
  },
};

export const WithInitialValue: ComponentStory = {
  args: {
    value: '12/25/2024 14:30:00',
    onChange: (value) => console.log('DateTime selected:', value),
  },
};
