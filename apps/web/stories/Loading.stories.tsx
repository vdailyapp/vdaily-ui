import type { Meta, StoryObj } from '@storybook/nextjs';

import { Loading } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Loading>;
type ComponentStory = StoryObj<typeof Loading>;

const meta: ComponentMeta = {
  title: 'UI/Loading',
  component: Loading,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {},
};
