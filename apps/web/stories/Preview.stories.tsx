import type { Meta, StoryObj } from '@storybook/react';
import { Preview } from '@vdailyapp/ui';
import { z } from 'zod';

type PreviewMeta = Meta<typeof Preview>;
type PreviewStory = StoryObj<typeof Preview>;

const meta: PreviewMeta = {
  title: 'components/Preview',
  component: Preview,
  tags: ['autodocs'],
};

export default meta;

export const Default: PreviewStory = {
  args: {},
  render: (args) => <Preview {...args} />,
};
