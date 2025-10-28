import type { Meta, StoryObj } from '@storybook/nextjs';

import { toast, ToastContainer } from '@vdailyapp/ui';
import { Button } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof ToastContainer>;
type ComponentStory = StoryObj<typeof ToastContainer>;

const meta: ComponentMeta = {
  title: 'UI/Toast',
  component: ToastContainer,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  render: () => (
    <div>
      <div className="flex flex-col gap-4">
        <Button onClick={() => toast.success('Success message!')}>Show Success Toast</Button>
        <Button onClick={() => toast.error('Error message!')}>Show Error Toast</Button>
        <Button onClick={() => toast.info('Info message!')}>Show Info Toast</Button>
        <Button onClick={() => toast.warning('Warning message!')}>Show Warning Toast</Button>
        <Button onClick={() => toast('Default message!')}>Show Default Toast</Button>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  ),
};
