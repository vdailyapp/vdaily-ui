import type { Meta, StoryObj } from '@storybook/react';
import { Loading } from '@vdailyapp/ui';
import { z } from 'zod';

type LoadingMeta = Meta<typeof Loading>;
type LoadingStory = StoryObj<typeof Loading>;

const meta: LoadingMeta = {
  title: 'components/Loading',
  component: Loading,
  tags: ['autodocs'],
};

export default meta;

export const Default: LoadingStory = {
  args: {},
  render: (args) => <Loading {...args} />,
};
