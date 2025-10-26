import type { Meta, StoryObj } from '@storybook/nextjs';

import { Icon } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Icon>;
type ComponentStory = StoryObj<typeof Icon>;

const meta: ComponentMeta = {
  title: 'UI/Icon',
  component: Icon,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    name: 'Home',
  },
};

export const WithSize: ComponentStory = {
  args: {
    name: 'Heart',
    fontSize: 48,
  },
};

export const DifferentIcons: ComponentStory = {
  render: () => (
    <div className="flex items-center gap-4">
      <Icon name="Home" />
      <Icon name="User" />
      <Icon name="Settings" />
      <Icon name="Heart" />
      <Icon name="Star" />
    </div>
  ),
};