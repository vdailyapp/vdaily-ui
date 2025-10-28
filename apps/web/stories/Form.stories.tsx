import type { Meta, StoryObj } from '@storybook/nextjs';
import { Field, Form } from '@vdailyapp/ui';
import { TextInput, TextAreaInput } from '@vdailyapp/ui';
import { Button } from '@vdailyapp/ui';
import { z } from 'zod';

type ComponentMeta = Meta<typeof Form>;
type ComponentStory = StoryObj<typeof Form>;

const meta: ComponentMeta = {
  title: 'UI/Form',
  component: Form,
  tags: ['autodocs'],
};

export default meta;

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  age: z.number().min(18, 'Must be at least 18 years old'),
});

type FormData = z.infer<typeof schema>;

export const BasicForm: ComponentStory = {
  render: () => (
    <Form<FormData>
      validationSchema={schema}
      onSubmit={(data) => console.log('Form submitted:', data)}
      onError={(errors) => console.log('Form errors:', errors)}
      className="max-w-md space-y-4"
    >
      <Field<FormData>
        name="name"
        label="Full Name"
        render={({ field }) => <TextInput {...field} placeholder="Enter your full name" />}
      />
      <Field<FormData>
        name="email"
        label="Email"
        render={({ field }) => <TextInput {...field} placeholder="Enter your email" type="email" />}
      />
      <Button type="submit">Submit Form</Button>
    </Form>
  ),
};

export const SimpleForm: ComponentStory = {
  render: () => (
    <Form
      onSubmit={(data) => console.log('Simple form submitted:', data)}
      className="max-w-md space-y-4"
    >
      <Field
        name="username"
        label="Username"
        render={({ field }) => <TextInput {...field} placeholder="Enter username" />}
      />
      <Field
        name="password"
        label="Password"
        render={({ field }) => (
          <TextInput {...field} type="password" placeholder="Enter password" />
        )}
      />
      <Button type="submit">Login</Button>
    </Form>
  ),
};

export const FormWithTextArea: ComponentStory = {
  render: () => (
    <Form
      onSubmit={(data) => console.log('Form with textarea submitted:', data)}
      className="max-w-md space-y-4"
    >
      <Field
        name="title"
        label="Title"
        render={({ field }) => <TextInput {...field} placeholder="Enter title" />}
      />
      <Field
        name="description"
        label="Description"
        render={({ field }) => (
          <TextAreaInput {...field} placeholder="Enter description" rows={5} />
        )}
      />
      <Field
        name="notes"
        label="Notes (Auto-resize)"
        render={({ field }) => <TextAreaInput {...field} placeholder="Enter notes" autoResize />}
      />
      <Button type="submit">Submit</Button>
    </Form>
  ),
};
