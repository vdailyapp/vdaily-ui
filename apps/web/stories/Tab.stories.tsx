import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from '@vdailyapp/ui';

type TabsMeta = Meta<typeof Tabs>;
type TabsStory = StoryObj<typeof Tabs>;

const meta: TabsMeta = {
  title: 'UI/Tabs',
  component: Tabs,
  tags: ['autodocs'],
};

export default meta;

export const Default: TabsStory = {
  args: {
    tabs: [
      {
        name: 'tab1',
        title: 'Tab 1',
        render: () => <div>Content of Tab 1</div>,
      },
      {
        name: 'tab2',
        title: 'Tab 2',
        render: () => <div>Content of Tab 2</div>,
      },
    ],
  },
};

export const SingleTab: TabsStory = {
  args: {
    tabs: [
      {
        name: 'tab1',
        title: 'Tab 1',
        render: () => <div>Content of Tab 1</div>,
      },
    ],
  },
};

export const MultipleTabs: TabsStory = {
  args: {
    tabs: [
      {
        name: 'tab1',
        title: 'Tab 1',
        render: () => <div>Content of Tab 1</div>,
      },
      {
        name: 'tab2',
        title: 'Tab 2',
        render: () => <div>Content of Tab 2</div>,
      },
      {
        name: 'tab3',
        title: 'Tab 3',
        render: () => <div>Content of Tab 3</div>,
      },
    ],
  },
};
