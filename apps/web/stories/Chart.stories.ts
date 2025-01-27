import type { Meta, StoryObj } from '@storybook/react';
import { Chart } from '@vdailyapp/ui'; // Replace with the actual path to your Chart component

// Define the types if necessary
interface ChartProps {
  data?: Array<Record<string, number>>; // Assuming data is an array of records, adjust the type accordingly
  type?: 'line' | 'bar' | 'area';
  width?: string | number;
  height?: number;
  xDataKey?: string;
  series?: Array<{ dataKey: string; color: string }>;
  showGrid?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  stackedBars?: boolean;
}

type ChartMeta = Meta<ChartProps>;
type ChartStory = StoryObj<ChartProps>;

const meta: ChartMeta = {
  title: 'Charts/Responsive Chart',
  component: Chart,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['line', 'bar', 'area'],
    },
    xDataKey: { control: 'text' },
    series: { control: 'object' },
    data: { control: 'object' },
    width: { control: { type: 'number', min: 100, max: 1000 } },
    height: { control: { type: 'number', min: 100, max: 1000 } },
    showGrid: { control: 'boolean' },
    showLegend: { control: 'boolean' },
    showTooltip: { control: 'boolean' },
    stackedBars: { control: 'boolean' },
  },
};

export default meta;

export const Default: ChartStory = {
  args: {
    data: [
      { name: 'Page A', value: 400 },
      { name: 'Page B', value: 300 },
      { name: 'Page C', value: 200 },
      { name: 'Page D', value: 278 },
      { name: 'Page E', value: 189 },
    ],
    type: 'line',
    width: '100%',
    height: 400,
    xDataKey: 'name',
    series: [{ dataKey: 'value', color: '#8884d8' }],
    showGrid: true,
    showLegend: true,
    showTooltip: true,
    stackedBars: false,
  },
};

export const BarChartExample: ChartStory = {
  args: {
    data: [
      { name: 'Page A', uv: 4000, pv: 2400, amt: 2400 },
      { name: 'Page B', uv: 3000, pv: 1398, amt: 2210 },
      { name: 'Page C', uv: 2000, pv: 9800, amt: 2290 },
      { name: 'Page D', uv: 2780, pv: 3908, amt: 2000 },
      { name: 'Page E', uv: 1890, pv: 4800, amt: 2181 },
    ],
    type: 'bar',
    xDataKey: 'name',
    series: [
      { dataKey: 'pv', color: '#8884d8' },
      { dataKey: 'uv', color: '#82ca9d' },
      { dataKey: 'amt', color: '#ffc658' },
    ],
    stackedBars: true,
  },
};

export const AreaChartExample: ChartStory = {
  args: {
    data: [
      { name: 'Page A', uv: 4000, pv: 2400, amt: 2400 },
      { name: 'Page B', uv: 3000, pv: 1398, amt: 2210 },
      { name: 'Page C', uv: 2000, pv: 9800, amt: 2290 },
      { name: 'Page D', uv: 2780, pv: 3908, amt: 2000 },
      { name: 'Page E', uv: 1890, pv: 4800, amt: 2181 },
    ],
    type: 'area',
    xDataKey: 'name',
    series: [
      { dataKey: 'pv', color: '#8884d8' },
      { dataKey: 'uv', color: '#82ca9d' },
      { dataKey: 'amt', color: '#ffc658' },
    ],
    stackedBars: true,
  },
};
