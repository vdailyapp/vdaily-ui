import type { Meta, StoryObj } from '@storybook/nextjs';

import { SwitchInput } from '@vdailyapp/ui';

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
