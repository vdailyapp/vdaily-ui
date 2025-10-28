import type { Meta, StoryObj } from '@storybook/nextjs';

import { MonthYearInput } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof MonthYearInput>;
type ComponentStory = StoryObj<typeof MonthYearInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/MonthYearInput',
  component: MonthYearInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    onChange: (value) => console.log('MonthYear selected:', value),
  },
};

export const WithInitialValue: ComponentStory = {
  args: {
    value: { month: 12, year: 2024 },
    onChange: (value) => console.log('MonthYear selected:', value),
  },
};

export const YearOnly: ComponentStory = {
  args: {
    isHideMonth: true,
    onChange: (value) => console.log('Year selected:', value),
  },
};
