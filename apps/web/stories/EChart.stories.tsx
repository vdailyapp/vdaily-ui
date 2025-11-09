import type { Meta, StoryObj } from '@storybook/nextjs';

import { EChart } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof EChart>;
type ComponentStory = StoryObj<typeof EChart>;

const meta: ComponentMeta = {
  title: 'Chart/EChart',
  component: EChart,
  tags: ['autodocs'],
};

export default meta;

// Sample data for charts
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
    option: {
      title: {
        text: 'Sales & Revenue',
      },
      tooltip: {
        trigger: 'axis',
      },
      legend: {
        data: ['Sales', 'Revenue'],
      },
      xAxis: {
        type: 'category',
        data: sampleData.map((item) => item.name),
      },
      yAxis: {
        type: 'value',
      },
      series: [
        {
          name: 'Sales',
          type: 'line',
          data: sampleData.map((item) => item.sales),
        },
        {
          name: 'Revenue',
          type: 'line',
          data: sampleData.map((item) => item.revenue),
        },
      ],
    },
    height: 400,
  },
};

export const BarChart: ComponentStory = {
  args: {
    option: {
      title: {
        text: 'Sales & Revenue Bar Chart',
      },
      tooltip: {
        trigger: 'axis',
      },
      legend: {
        data: ['Sales', 'Revenue'],
      },
      xAxis: {
        type: 'category',
        data: sampleData.map((item) => item.name),
      },
      yAxis: {
        type: 'value',
      },
      series: [
        {
          name: 'Sales',
          type: 'bar',
          data: sampleData.map((item) => item.sales),
        },
        {
          name: 'Revenue',
          type: 'bar',
          data: sampleData.map((item) => item.revenue),
        },
      ],
    },
    height: 400,
  },
};

export const PieChart: ComponentStory = {
  args: {
    option: {
      title: {
        text: 'Sales Distribution',
        left: 'center',
      },
      tooltip: {
        trigger: 'item',
      },
      legend: {
        orient: 'vertical',
        left: 'left',
      },
      series: [
        {
          name: 'Sales',
          type: 'pie',
          radius: '50%',
          data: sampleData.map((item) => ({ value: item.sales, name: item.name })),
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)',
            },
          },
        },
      ],
    },
    height: 400,
  },
};

export const AreaChart: ComponentStory = {
  args: {
    option: {
      title: {
        text: 'Stacked Area Chart',
      },
      tooltip: {
        trigger: 'axis',
      },
      legend: {
        data: ['Sales', 'Revenue'],
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: sampleData.map((item) => item.name),
      },
      yAxis: {
        type: 'value',
      },
      series: [
        {
          name: 'Sales',
          type: 'line',
          stack: 'Total',
          areaStyle: {},
          data: sampleData.map((item) => item.sales),
        },
        {
          name: 'Revenue',
          type: 'line',
          stack: 'Total',
          areaStyle: {},
          data: sampleData.map((item) => item.revenue),
        },
      ],
    },
    height: 400,
  },
};

export const ScatterChart: ComponentStory = {
  args: {
    option: {
      title: {
        text: 'Sales vs Revenue Scatter',
      },
      tooltip: {
        trigger: 'item',
      },
      xAxis: {
        type: 'value',
        name: 'Sales',
      },
      yAxis: {
        type: 'value',
        name: 'Revenue',
      },
      series: [
        {
          name: 'Sales vs Revenue',
          type: 'scatter',
          data: sampleData.map((item) => [item.sales, item.revenue]),
        },
      ],
    },
    height: 400,
  },
};

export const WithLoading: ComponentStory = {
  args: {
    option: {
      title: {
        text: 'Chart with Loading',
      },
      xAxis: {
        type: 'category',
        data: ['A', 'B', 'C'],
      },
      yAxis: {
        type: 'value',
      },
      series: [
        {
          type: 'bar',
          data: [120, 200, 150],
        },
      ],
    },
    showLoading: true,
    height: 400,
  },
};


export const CandleStickChart: ComponentStory = {
  args: {
    option: {
      xAxis: {
        data: ['2017-10-24', '2017-10-25', '2017-10-26', '2017-10-27'],
      },
      yAxis: {},
      series: [
        {
          type: 'candlestick',
          data: [
            [20, 34, 10, 38],
            [40, 35, 30, 50],
            [31, 38, 33, 44],
            [38, 15, 5, 42],
          ],
        },
      ],
    },
  },
};