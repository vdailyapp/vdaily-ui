import type { Meta, StoryObj } from '@storybook/nextjs';
import { LoginForm } from '@vdailyapp/ui';
import { z } from 'zod';

type LoginFormMeta = Meta<typeof LoginForm>;
type LoginFormStory = StoryObj<typeof LoginForm>;

const meta: LoginFormMeta = {
  title: 'components/LoginForm',
  component: LoginForm,
  tags: ['autodocs'],
};

export default meta;

export const Default: LoginFormStory = {
  args: {},
  render: (args) => <LoginForm {...args} />,
};
