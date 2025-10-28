import type { Meta, StoryObj } from '@storybook/nextjs';

import { Divider } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Divider>;
type ComponentStory = StoryObj<typeof Divider>;

const meta: ComponentMeta = {
  title: 'UI/Divider',
  component: Divider,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {},
};

export const InContent: ComponentStory = {
  render: () => (
    <div className="flex items-center gap-4">
      <span>First section</span>
      <Divider />
      <span>Second section</span>
      <Divider />
      <span>Third section</span>
    </div>
  ),
};
