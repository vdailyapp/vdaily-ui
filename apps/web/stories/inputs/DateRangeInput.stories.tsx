import type { Meta, StoryObj } from '@storybook/nextjs';

import { DateRangeInput } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof DateRangeInput>;
type ComponentStory = StoryObj<typeof DateRangeInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/DateRangeInput',
  component: DateRangeInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    onChange: (dateRange) => console.log('Date range selected:', dateRange),
  },
};

export const WithInitialValue: ComponentStory = {
  args: {
    value: ['01/01/2024', '31/12/2024'],
    onChange: (dateRange) => console.log('Date range selected:', dateRange),
  },
};
