import type { Meta, StoryObj } from '@storybook/nextjs';

import { Pagination } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Pagination>;
type ComponentStory = StoryObj<typeof Pagination>;

const meta: ComponentMeta = {
  title: 'UI/Pagination',
  component: Pagination,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    current: 1,
    total: 50,
    onChange: (page, pageSize) => console.log('Page changed:', page, pageSize),
  },
};

export const WithPageSizeChanger: ComponentStory = {
  args: {
    current: 1,
    total: 500,
    showSizeChanger: true,
    pageSizeOptions: ['10', '20', '50', '100'],
    showQuickJumper: true,
    onChange: (page, pageSize) => console.log('Page changed:', page, pageSize),
  },
};

export const Simple: ComponentStory = {
  args: {
    current: 1,
    total: 50,
    simple: true,
    onChange: (page, pageSize) => console.log('Page changed:', page, pageSize),
  },
};

export const WithTotal: ComponentStory = {
  args: {
    current: 1,
    total: 500,
    showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
    onChange: (page, pageSize) => console.log('Page changed:', page, pageSize),
  },
};
