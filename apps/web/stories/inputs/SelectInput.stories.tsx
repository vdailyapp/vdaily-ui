import type { Meta, StoryObj } from '@storybook/nextjs';

import { SelectInput } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof SelectInput>;
type ComponentStory = StoryObj<typeof SelectInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/SelectInput',
  component: SelectInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    placeholder: 'Enter text here',
    options: Array.from({ length: 5 }, (_, i) => ({
      value: `value-${i}`,
      label: `Option ${i + 1}`,
    })),
  },
};
