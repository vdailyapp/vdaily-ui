import type { Meta, StoryObj } from '@storybook/nextjs';

import { TextAreaInput } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof TextAreaInput>;
type ComponentStory = StoryObj<typeof TextAreaInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/TextAreaInput',
  component: TextAreaInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    placeholder: 'Enter your message here...',
  },
};

export const WithRows: ComponentStory = {
  args: {
    placeholder: 'This textarea has 5 rows',
    rows: 5,
  },
};

export const AutoResize: ComponentStory = {
  args: {
    placeholder: 'This textarea will auto-resize as you type',
    autoResize: true,
  },
};

export const Disabled: ComponentStory = {
  args: {
    placeholder: 'This textarea is disabled',
    disabled: true,
    value: 'This is a disabled textarea',
  },
};
