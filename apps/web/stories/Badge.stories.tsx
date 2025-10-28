import type { Meta, StoryObj } from '@storybook/nextjs';

import { Badge } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Badge>;
type ComponentStory = StoryObj<typeof Badge>;

const meta: ComponentMeta = {
  title: 'UI/Badge',
  component: Badge,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    children: 'Default',
    color: 'blue',
  },
};

export const Red: ComponentStory = {
  args: {
    children: 'Red Badge',
    color: 'red',
  },
};

export const Sky: ComponentStory = {
  args: {
    children: 'Sky Badge',
    color: 'sky',
  },
};

export const Emerald: ComponentStory = {
  args: {
    children: 'Emerald Badge',
    color: 'emerald',
  },
};

export const Amber: ComponentStory = {
  args: {
    children: 'Amber Badge',
    color: 'amber',
  },
};

export const Rose: ComponentStory = {
  args: {
    children: 'Rose Badge',
    color: 'rose',
  },
};

export const Slate: ComponentStory = {
  args: {
    children: 'Slate Badge',
    color: 'slate',
  },
};

export const AllColors: ComponentStory = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge color="red">Red</Badge>
      <Badge color="sky">Sky</Badge>
      <Badge color="emerald">Emerald</Badge>
      <Badge color="amber">Amber</Badge>
      <Badge color="rose">Rose</Badge>
      <Badge color="blue">Blue</Badge>
      <Badge color="slate">Slate</Badge>
    </div>
  ),
};
