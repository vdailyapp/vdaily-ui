import type { Meta, StoryObj } from '@storybook/nextjs';

import { TextInput } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof TextInput>;
type ComponentStory = StoryObj<typeof TextInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/TextInput',
  component: TextInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    placeholder: 'Enter text here',
  },
};
