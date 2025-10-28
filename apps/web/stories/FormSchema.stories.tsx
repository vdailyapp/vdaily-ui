import type { Meta, StoryObj } from '@storybook/nextjs';
import { FormSchema, FormType, TextInput } from '@vdailyapp/ui';
import { z } from 'zod';

type FormSchemaMeta = Meta<typeof FormSchema>;
type FormSchemaStory = StoryObj<typeof FormSchema>;

const meta: FormSchemaMeta = {
  title: 'UI/Form/FormSchema',
  component: FormSchema,
  tags: ['autodocs'],
};

export default meta;

export const Default: FormSchemaStory = {
  args: {
    config: [
      {
        label: 'Username',
        name: 'username',
        type: FormType.Text,
      },
      {
        label: 'Password',
        name: 'password',
        type: FormType.Text,
      },
    ],
  },
  render: (args) => <FormSchema {...args} />,
};

export const WithCustomRender: FormSchemaStory = {
  args: {
    config: [
      {
        label: 'Username',
        name: 'username',
        type: FormType.Text,
        render: (item) => <TextInput {...item.inputProps} />,
      },
      {
        label: 'Password',
        name: 'password',
        type: FormType.Text,
      },
    ],
  },
  render: (args) => <FormSchema {...args} />,
};

export const WithRules: FormSchemaStory = {
  args: {
    config: [
      {
        label: 'Username',
        name: 'username',
        type: FormType.Text,
        rules: {
          required: true,
          validate: (value) => {
            return value.length > 5 || 'Username must be at least 5 characters';
          },
        },
      },
      {
        label: 'Password',
        name: 'password',
        type: FormType.Text,
      },
    ],
  },
  render: (args) => <FormSchema {...args} />,
};

export const WithZod: FormSchemaStory = {
  args: {
    config: [
      {
        label: 'Username',
        name: 'username',
        type: FormType.Text,
        schema: z.string().min(3),
      },
      {
        label: 'Password',
        name: 'password',
        type: FormType.Password,
        schema: z.string().min(6),
      },
      {
        label: 'Password',
        name: 'password',
        type: FormType.Select,
        inputProps: {
          options: [
            { label: 'Option 1', value: 'option1' },
            { label: 'Option 2', value: 'option2' },
            { label: 'Option 3', value: 'option3' },
          ],
        },
        schema: z.string().min(6),
      },
    ],
  },
  render: (args) => <FormSchema {...args} />,
};

const options = [
  { label: 'Option 1', value: 'option1' },
  { label: 'Option 2', value: 'option2' },
  { label: 'Option 3', value: 'option3' },
];

export const WithAllInput: FormSchemaStory = {
  args: {
    config: Object.keys(FormType).map((type, index) => ({
      label: type,
      type: type as FormType,
      name: type,
      inputProps: {
        options,
      },
    })),
    layout: 'horizontal',
  },
  render: (args) => <FormSchema {...args} />,
};
