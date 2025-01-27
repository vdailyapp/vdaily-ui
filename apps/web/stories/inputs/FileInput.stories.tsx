import React from 'react';
import type { Meta, StoryFn, StoryObj } from '@storybook/react';
import { FileInput } from '@vdailyapp/ui';

// Correctly type the meta object
const meta: Meta<typeof FileInput> = {
  title: 'UI/Input/FileInput',
  component: FileInput,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;

// Helper type for our stories
type Story = StoryObj<typeof FileInput>;

// Wrapper to ensure consistent layout
const Template: StoryFn<typeof FileInput> = (args) => (
  <div className="max-w-lg">
    <FileInput {...args} />
  </div>
);

export const Default: Story = {
  render: Template,
  args: {
    multiple: true,
  },
};

export const ImagesOnly: Story = {
  render: Template,
  args: {
    accept: {
      'image/*': [],
    },
    multiple: true,
  },
};

export const SingleFile: Story = {
  render: Template,
  args: {
    multiple: false,
    maxFiles: 1,
  },
};

export const WithSizeLimit: Story = {
  render: Template,
  args: {
    maxSize: 1024 * 1024 * 2, // 2MB
    errorMessages: {
      maxSize: 'File is too large. Maximum size is 2MB',
    },
  },
};

// with clear on upload

export const ClearOnUpload: Story = {
  render: Template,
  args: {
    clearOnUpload: true,
    onChange: (files) => {
      console.log('Files:', files);
    },
  },
};
