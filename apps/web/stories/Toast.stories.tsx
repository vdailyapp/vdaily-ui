import type { Meta, StoryObj } from '@storybook/react';
import { Button, toast, ToastContainer } from '@vdailyapp/ui';
import { z } from 'zod';

type ToastMeta = Meta<any>;
type ToastStory = StoryObj<any>;

const meta: ToastMeta = {
  title: 'components/Toast',
  // component: Toast,
  tags: ['autodocs'],
};

export default meta;

export const Default: ToastStory = {
  args: {},
  render: (args) => {
    return (
      <div>
        <ToastContainer />
        <Button
          onClick={() => {
            toast.success('this is a toast message');
          }}
          variant="primary"
        >
          Toast
        </Button>
      </div>
    );
  },
};
