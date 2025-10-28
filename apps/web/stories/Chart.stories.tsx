import type { Meta, StoryObj } from '@storybook/nextjs';

import { Chart } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Chart>;
type ComponentStory = StoryObj<typeof Chart>;

const meta: ComponentMeta = {
  title: 'UI/Chart',
  component: Chart,
  tags: ['autodocs'],
};

export default meta;

const sampleData = [
  { name: 'Jan', sales: 4000, revenue: 2400 },
  { name: 'Feb', sales: 3000, revenue: 1398 },
  { name: 'Mar', sales: 2000, revenue: 9800 },
  { name: 'Apr', sales: 2780, revenue: 3908 },
  { name: 'May', sales: 1890, revenue: 4800 },
  { name: 'Jun', sales: 2390, revenue: 3800 },
];

export const LineChart: ComponentStory = {
  args: {
    data: sampleData,
    type: 'line',
    xDataKey: 'name',
    series: [
      { dataKey: 'sales', color: '#8884d8' },
      { dataKey: 'revenue', color: '#82ca9d' },
    ],
    height: 300,
  },
};

export const BarChart: ComponentStory = {
  args: {
    data: sampleData,
    type: 'bar',
    xDataKey: 'name',
    series: [
      { dataKey: 'sales', color: '#8884d8' },
      { dataKey: 'revenue', color: '#82ca9d' },
    ],
    height: 300,
  },
};

export const AreaChart: ComponentStory = {
  args: {
    data: sampleData,
    type: 'area',
    xDataKey: 'name',
    series: [
      { dataKey: 'sales', color: '#8884d8' },
      { dataKey: 'revenue', color: '#82ca9d' },
    ],
    height: 300,
  },
};

export const SimpleChart: ComponentStory = {
  args: {
    data: [
      { name: 'A', value: 400 },
      { name: 'B', value: 300 },
      { name: 'C', value: 300 },
      { name: 'D', value: 200 },
    ],
    type: 'line',
    xDataKey: 'name',
    series: [{ dataKey: 'value', color: '#ff7300' }],
    height: 250,
  },
};
