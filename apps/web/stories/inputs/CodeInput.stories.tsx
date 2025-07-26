import type { Meta, StoryObj } from '@storybook/react';
import { CodeInput } from '@vdailyapp/ui';

type FormMeta = Meta<typeof CodeInput>;
type FormStory = StoryObj<typeof CodeInput>;

const meta: FormMeta = {
  title: 'UI/Form/CodeInput',
  component: CodeInput,
  tags: ['autodocs'],
  args: {
    value: '',
  },
  argTypes: {
    height: { control: 'text' },
    width: { control: 'text' },
    defaultLanguage: { control: 'text' },
    defaultValue: { control: 'text' },
    theme: { control: { type: 'select', options: ['vs-dark', 'vs-light', 'hc-black'] } },
    options: { control: 'object' },
  },
};

export default meta;

export const Default: FormStory = {
  args: {
    // onSubmit: (data) => console.log('Submit:', data),
    // onError: (errors) => console.log('Error:', errors),
  },
  render: (args) => (
    <div className="h-12 w-full">
      <CodeInput {...args}></CodeInput>
    </div>
  ),
};
