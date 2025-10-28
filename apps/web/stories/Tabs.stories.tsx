import type { Meta, StoryObj } from '@storybook/nextjs';
import { Tabs } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Tabs>;
type ComponentStory = StoryObj<typeof Tabs>;

const meta: ComponentMeta = {
  title: 'UI/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['underline', 'pills', 'enclosed'],
      description: 'Visual variant of the tabs',
    },
  },
};

export default meta;

const sampleTabs = [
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
];

export const Default: ComponentStory = {
  args: {
    tabs: sampleTabs,
    onChange: (key: string) => console.log('Active tab:', key),
  },
};

export const Underline: ComponentStory = {
  args: {
    tabs: sampleTabs,
    variant: 'underline',
    onChange: (key: string) => console.log('Active tab:', key),
  },
};

export const Pills: ComponentStory = {
  args: {
    tabs: sampleTabs,
    variant: 'pills',
    onChange: (key: string) => console.log('Active tab:', key),
  },
};

export const Enclosed: ComponentStory = {
  args: {
    tabs: sampleTabs,
    variant: 'enclosed',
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
    variant: 'underline',
    onChange: (key: string) => console.log('Active tab:', key),
  },
};
