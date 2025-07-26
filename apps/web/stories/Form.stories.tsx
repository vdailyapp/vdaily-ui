import type { Meta, StoryObj } from '@storybook/react';
import { Form, TextInput } from '@vdailyapp/ui';
import { z } from 'zod';

type FormMeta = Meta<typeof Form>;
type FormStory = StoryObj<typeof Form>;

const meta: FormMeta = {
  title: 'UI/Form/Form',
  component: Form,
  tags: ['autodocs'],
};

export default meta;

export const Default: FormStory = {
  args: {
    onSubmit: (data) => console.log('Submit:', data),
    onError: (errors) => console.log('Error:', errors),
  },
  render: (args) => (
    <Form {...args}>
      <Form.Item name="username" label="Username">
        <TextInput />
      </Form.Item>
      <Form.Item name="password" label="Password" type="password">
        <TextInput />
      </Form.Item>
    </Form>
  ),
};

export const WithCustomSubmit: FormStory = {
  args: {
    onSubmit: (data) => console.log('Custom Submit:', data),
  },
  render: (args) => (
    <Form {...args}>
      <Form.Item name="username" label="Username" />
      <Form.Item name="password" label="Password" type="password" />
      <Form.Submit onSubmit={(data) => console.log('Custom Submit:', data)}>
        Custom Submit Button
      </Form.Submit>
    </Form>
  ),
};

const schema = z.object({
  username: z.string().min(3, { message: 'Username must be at least 3 characters long' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
});

export const FormWithZod: FormStory = {
  args: {
    onSubmit: (data) => console.log('Submit:', data),
    onError: (errors) => console.log('Error:', errors),
  },
  render: (args) => (
    <Form validationSchema={schema}>
      <Form.Item name="username" label="Username">
        <TextInput />
      </Form.Item>
      <Form.Item name="password" label="Password">
        <TextInput />
      </Form.Item>
    </Form>
  ),
};
