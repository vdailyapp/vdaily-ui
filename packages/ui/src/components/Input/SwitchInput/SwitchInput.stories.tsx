import type { Meta, StoryObj } from '@storybook/react';

import { SwitchInput } from '.';

type ComponentMeta = Meta<typeof SwitchInput>;
type ComponentStory = StoryObj<typeof SwitchInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/SwitchInput',
  component: SwitchInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    value: false,
  },
};

export const Enabled: ComponentStory = {
  args: {
    value: true,
  },
};