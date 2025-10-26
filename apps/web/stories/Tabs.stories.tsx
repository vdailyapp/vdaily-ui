import type { Meta, StoryObj } from '@storybook/nextjs';
import { Tabs } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Tabs>;
type ComponentStory = StoryObj<typeof Tabs>;

const meta: ComponentMeta = {
  title: 'UI/Tabs',
  component: Tabs,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    tabs: [
      {
        name: 'tab1',
        title: 'Tab 1',
        render: () => <div className="p-4">Content of Tab 1</div>,
      },
      {
        name: 'tab2',
        title: 'Tab 2',
        render: () => <div className="p-4">Content of Tab 2</div>,
      },
      {
        name: 'tab3',
        title: 'Tab 3',
        render: () => <div className="p-4">Content of Tab 3</div>,
      },
    ],
    onChange: (key: string) => console.log('Active tab:', key),
  },
};

export const WithActiveTab: ComponentStory = {
  args: {
    tabs: [
      {
        name: 'overview',
        title: 'Overview',
        render: () => <div className="p-4">Overview content</div>,
      },
      {
        name: 'details',
        title: 'Details',
        render: () => <div className="p-4">Details content</div>,
      },
      {
        name: 'settings',
        title: 'Settings',
        render: () => <div className="p-4">Settings content</div>,
      },
    ],
    activeTab: 'details',
    onChange: (key: string) => console.log('Active tab:', key),
  },
};
