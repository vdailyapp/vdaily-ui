import type { Meta, StoryObj } from '@storybook/nextjs';

import { CheckBoxInput } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof CheckBoxInput>;
type ComponentStory = StoryObj<typeof CheckBoxInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/CheckBoxInput',
  component: CheckBoxInput,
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
    value: [],
  },
};

export const WithSelectedValues: ComponentStory = {
  args: {
    options: [
      { label: 'React', value: 'react' },
      { label: 'Vue', value: 'vue' },
      { label: 'Angular', value: 'angular' },
      { label: 'Svelte', value: 'svelte' },
    ],
    value: ['react', 'vue'],
  },
};
