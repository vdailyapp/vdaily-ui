import type { Meta, StoryObj } from '@storybook/nextjs';

import { PasswordInput } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof PasswordInput>;
type ComponentStory = StoryObj<typeof PasswordInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/PasswordInput',
  component: PasswordInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    placeholder: 'Enter your password',
  },
};

export const WithValue: ComponentStory = {
  args: {
    value: 'secretpassword',
    placeholder: 'Enter your password',
  },
};
