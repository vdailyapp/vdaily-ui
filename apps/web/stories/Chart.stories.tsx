import type { Meta, StoryObj } from '@storybook/nextjs';

import { Chart, LineChartComponent, BarChartComponent, AreaChartComponent } from '@vdailyapp/ui';

const sampleData = [
  { name: 'Jan', sales: 4000, revenue: 2400 },
  { name: 'Feb', sales: 3000, revenue: 1398 },
  { name: 'Mar', sales: 2000, revenue: 9800 },
  { name: 'Apr', sales: 2780, revenue: 3908 },
  { name: 'May', sales: 1890, revenue: 4800 },
  { name: 'Jun', sales: 2390, revenue: 3800 },
];

const simpleData = [
  { name: 'A', value: 400 },
  { name: 'B', value: 300 },
  { name: 'C', value: 300 },
  { name: 'D', value: 200 },
];

// Main Chart Component Stories
type ChartMeta = Meta<typeof Chart>;
type ChartStory = StoryObj<typeof Chart>;

const chartMeta: ChartMeta = {
  title: 'Chart/Chart',
  component: Chart,
  tags: ['autodocs'],
};

export const LineChart: ChartStory = {
  ...chartMeta,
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

export const BarChart: ChartStory = {
  ...chartMeta,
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

export const AreaChart: ChartStory = {
  ...chartMeta,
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

export const SimpleChart: ChartStory = {
  ...chartMeta,
  args: {
    data: simpleData,
    type: 'line',
    xDataKey: 'name',
    series: [{ dataKey: 'value', color: '#ff7300' }],
    height: 250,
  },
};

// Individual Chart Component Stories
type LineChartMeta = Meta<typeof LineChartComponent>;
type LineChartStory = StoryObj<typeof LineChartComponent>;

const lineChartMeta: LineChartMeta = {
  title: 'Chart/LineChart',
  component: LineChartComponent,
  tags: ['autodocs'],
};

export const LineChartComponentStory: LineChartStory = {
  ...lineChartMeta,
  args: {
    data: sampleData,
    height: 300,
    xDataKey: 'name',
    series: [
      { dataKey: 'sales', color: '#8884d8' },
      { dataKey: 'revenue', color: '#82ca9d' },
    ],
    showGrid: true,
    showTooltip: true,
    showLegend: true,
  },
};

type BarChartMeta = Meta<typeof BarChartComponent>;
type BarChartStory = StoryObj<typeof BarChartComponent>;

const barChartMeta: BarChartMeta = {
  title: 'Chart/BarChart',
  component: BarChartComponent,
  tags: ['autodocs'],
};

export const BarChartComponentStory: BarChartStory = {
  ...barChartMeta,
  args: {
    data: sampleData,
    height: 300,
    xDataKey: 'name',
    series: [
      { dataKey: 'sales', color: '#8884d8' },
      { dataKey: 'revenue', color: '#82ca9d' },
    ],
    showGrid: true,
    showTooltip: true,
    showLegend: true,
    stackedBars: false,
  },
};

export const StackedBarChart: BarChartStory = {
  ...barChartMeta,
  args: {
    data: sampleData,
    height: 300,
    xDataKey: 'name',
    series: [
      { dataKey: 'sales', color: '#8884d8' },
      { dataKey: 'revenue', color: '#82ca9d' },
    ],
    showGrid: true,
    showTooltip: true,
    showLegend: true,
    stackedBars: true,
  },
};

type AreaChartMeta = Meta<typeof AreaChartComponent>;
type AreaChartStory = StoryObj<typeof AreaChartComponent>;

const areaChartMeta: AreaChartMeta = {
  title: 'Chart/AreaChart',
  component: AreaChartComponent,
  tags: ['autodocs'],
};

export const AreaChartComponentStory: AreaChartStory = {
  ...areaChartMeta,
  args: {
    data: sampleData,
    height: 300,
    xDataKey: 'name',
    series: [
      { dataKey: 'sales', color: '#8884d8' },
      { dataKey: 'revenue', color: '#82ca9d' },
    ],
    showGrid: true,
    showTooltip: true,
    showLegend: true,
    stackedBars: false,
  },
};

export const StackedAreaChart: AreaChartStory = {
  ...areaChartMeta,
  args: {
    data: sampleData,
    height: 300,
    xDataKey: 'name',
    series: [
      { dataKey: 'sales', color: '#8884d8' },
      { dataKey: 'revenue', color: '#82ca9d' },
    ],
    showGrid: true,
    showTooltip: true,
    showLegend: true,
    stackedBars: true,
  },
};

export default chartMeta;
