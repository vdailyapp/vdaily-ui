import type { Meta, StoryObj } from '@storybook/react';

import { NumberInput } from '.';

type ComponentMeta = Meta<typeof NumberInput>;
type ComponentStory = StoryObj<typeof NumberInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/NumberInput',
  component: NumberInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    placeholder: 'Enter text here',
  },
};
