import type { Meta, StoryObj } from '@storybook/nextjs';

import { Table } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Table>;
type ComponentStory = StoryObj<typeof Table>;

const meta: ComponentMeta = {
  title: 'UI/Table',
  component: Table,
  tags: ['autodocs'],
};

export default meta;

const sampleData = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
    email: 'john@example.com',
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    email: 'jim@example.com',
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sidney No. 1 Lake Park',
    email: 'joe@example.com',
  },
];

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email',
  },
];

export const Default: ComponentStory = {
  args: {
    columns,
    dataSource: sampleData,
  },
};

export const WithPagination: ComponentStory = {
  args: {
    columns,
    dataSource: Array.from({ length: 50 }, (_, i) => ({
      key: `${i + 1}`,
      name: `User ${i + 1}`,
      age: 20 + (i % 50),
      address: `Address ${i + 1}`,
      email: `user${i + 1}@example.com`,
    })),
    pagination: {
      pageSize: 10,
      showSizeChanger: true,
      showQuickJumper: true,
    },
  },
};

export const WithSelection: ComponentStory = {
  args: {
    columns,
    dataSource: sampleData,
    rowSelection: {
      type: 'checkbox',
      onChange: (selectedRowKeys, selectedRows) => {
        console.log('Selected rows:', selectedRowKeys, selectedRows);
      },
    },
  },
};
