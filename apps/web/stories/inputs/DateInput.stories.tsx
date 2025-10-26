import type { Meta, StoryObj } from '@storybook/nextjs';

import { DateInput } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof DateInput>;
type ComponentStory = StoryObj<typeof DateInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/DateInput',
  component: DateInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    value: '10/09/2001',
  },
};
