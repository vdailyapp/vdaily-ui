import type { Meta, StoryObj } from '@storybook/nextjs';

import { CodeInput } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof CodeInput>;
type ComponentStory = StoryObj<typeof CodeInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/CodeInput',
  component: CodeInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    value: 'console.log("Hello, World!");',
    onChange: (value) => console.log('Code changed:', value),
    height: '200px',
  },
};

export const JavaScript: ComponentStory = {
  args: {
    value: `function greetUser(name) {
  return \`Hello, \${name}!\`;
}

const message = greetUser('John');
console.log(message);`,
    onChange: (value) => console.log('JavaScript code changed:', value),
    language: 'javascript',
    height: '200px',
  },
};

export const JSON: ComponentStory = {
  args: {
    value: `{
  "name": "John Doe",
  "age": 30,
  "city": "New York",
  "isActive": true
}`,
    onChange: (value) => console.log('JSON changed:', value),
    language: 'json',
    height: '200px',
  },
};
