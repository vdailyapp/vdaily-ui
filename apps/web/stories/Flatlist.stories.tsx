import type { Meta, StoryObj } from '@storybook/nextjs';
import { FlatList, FlatListProps } from '@vdailyapp/ui';

type ComponentMeta = Meta<FlatListProps>;
type ComponentStory = StoryObj<FlatListProps>;

const meta: ComponentMeta = {
  title: 'UI/FlatList',
  component: FlatList,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    data: Array.from({ length: 1000 }, (_, i) => ({
      key: String(i),
      title: `Item ${i}`,
    })),
    keyExtractor(item, index) {
      return item.key;
    },
    renderItem({ item, index }) {
      return <div>{item.title}</div>;
    },
    rowHeight: 50,
  },
  render(args) {
    return (
      <div style={{ width: 300, height: 300 }}>
        <FlatList {...args} />;
      </div>
    );
  },
};

export const MultipleColumns: ComponentStory = {
  args: {
    data: Array.from({ length: 1000 }, (_, i) => ({
      key: String(i),
      title: `Item ${i}`,
    })),
    keyExtractor(item, index) {
      return item.key;
    },
    renderItem({ item, index }) {
      return <div>{item.title}</div>;
    },
    rowHeight: 50,
    columnCount: 3,
  },
  render(args) {
    return (
      <div style={{ width: 300, height: 300 }}>
        <FlatList {...args} />;
      </div>
    );
  },
};
