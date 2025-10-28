import type { Meta, StoryObj } from '@storybook/react';
import { z } from 'zod';
import { useState } from 'react';

import { Form, Field } from '@vdailyapp/ui';
import { TextInput } from '@vdailyapp/ui';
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

// Enhanced form with all new features
export const EnhancedForm: ComponentStory = {
  render: () => (
    <Form<FormData>
      validationSchema={schema}
      onSubmit={(data) => console.log('Form submitted:', data)}
      onError={(errors) => console.log('Form errors:', errors)}
      className="max-w-md rounded-lg border border-gray-200 p-6"
    >
      <Field<FormData>
        name="name"
        label="Full Name"
        description="Enter your legal first and last name"
        tooltip="This name will appear on your profile"
        rules={{ required: true }}
      >
        <TextInput placeholder="John Doe" />
      </Field>

      <Field<FormData>
        name="email"
        label="Email Address"
        description="We'll never share your email with anyone else"
        rules={{ required: true }}
      >
        <TextInput type="email" placeholder="john.doe@example.com" />
      </Field>

      <Field<FormData>
        name="age"
        label="Age"
        description="You must be at least 18 years old"
      >
        <TextInput type="number" placeholder="25" />
      </Field>
    </Form>
  ),
};

// Form without default buttons
export const FormWithoutDefaultButtons: ComponentStory = {
  render: () => (
    <Form
      onSubmit={(data) => console.log('Form submitted:', data)}
      showDefaultButtons={false}
      className="max-w-md space-y-4 rounded-lg border border-gray-200 p-6"
    >
      <Field name="username" label="Username" rules={{ required: true }}>
        <TextInput placeholder="Enter username" />
      </Field>

      <Field name="password" label="Password" rules={{ required: true }}>
        <TextInput type="password" placeholder="Enter password" />
      </Field>

      <div className="flex gap-2">
        <Button type="submit" variant="primary" className="flex-1">
          Sign In
        </Button>
        <Button type="button" variant="secondary" className="flex-1">
          Cancel
        </Button>
      </div>
    </Form>
  ),
};

// Form with loading state
export const FormWithLoadingState: ComponentStory = {
  render: () => {
    const [loading, setLoading] = useState(false);

    const handleSubmit = (data: any) => {
      setLoading(true);
      console.log('Form submitted:', data);
      setTimeout(() => setLoading(false), 2000);
    };

    return (
      <Form
        onSubmit={handleSubmit}
        loading={loading}
        className="max-w-md space-y-4 rounded-lg border border-gray-200 p-6"
      >
        <Field name="email" label="Email" rules={{ required: true }}>
          <TextInput type="email" placeholder="your@email.com" />
        </Field>

        <Field name="message" label="Message" rules={{ required: true }}>
          <TextInput placeholder="Type your message..." />
        </Field>
      </Form>
    );
  },
};

// Form with horizontal layout
export const FormWithHorizontalLayout: ComponentStory = {
  render: () => (
    <Form
      onSubmit={(data) => console.log('Form submitted:', data)}
      className="max-w-2xl space-y-4 rounded-lg border border-gray-200 p-6"
    >
      <Field name="firstName" label="First Name" layout="horizontal" rules={{ required: true }}>
        <TextInput placeholder="John" />
      </Field>

      <Field name="lastName" label="Last Name" layout="horizontal" rules={{ required: true }}>
        <TextInput placeholder="Doe" />
      </Field>

      <Field name="email" label="Email" layout="horizontal" rules={{ required: true }}>
        <TextInput type="email" placeholder="john@example.com" />
      </Field>
    </Form>
  ),
};

// Basic form (kept for backward compatibility)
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
        render={({ field }) => <TextInput {...field} type="password" placeholder="Enter password" />}
      />
      <Button type="submit">Login</Button>
    </Form>
  ),
};
