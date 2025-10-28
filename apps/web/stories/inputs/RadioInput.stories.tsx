import type { Meta, StoryObj } from '@storybook/nextjs';

import { RadioInput } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof RadioInput>;
type ComponentStory = StoryObj<typeof RadioInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/RadioInput',
  component: RadioInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    options: [
      { label: 'Option 1', value: 'option1' },
      { label: 'Option 2', value: 'option2' },
      { label: 'Option 3', value: 'option3' },
    ],
    value: '',
  },
};

export const WithSelectedValue: ComponentStory = {
  args: {
    options: [
      { label: 'React', value: 'react' },
      { label: 'Vue', value: 'vue' },
      { label: 'Angular', value: 'angular' },
    ],
    value: 'react',
  },
};
