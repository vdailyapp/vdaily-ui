import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { TextInput } from '@vdailyapp/ui';
import { z } from 'zod';

type TextInputMeta = Meta<typeof TextInput>;
type TextInputStory = StoryObj<typeof TextInput>;

const meta: TextInputMeta = {
  title: 'UI/Input/TextInput',
  component: TextInput,
  tags: ['autodocs'],
  args: {
    value: '',
    placeholder: 'Enter text',
  },
};

export default meta;

export const Default: TextInputStory = {
  args: {
    value: '',
    placeholder: 'Enter text',
  },
  render: (args) => {
    const [text, setText] = useState('');
    return <TextInput value={text} onChange={(v) => setText(v)} {...args} />;
  },
};
