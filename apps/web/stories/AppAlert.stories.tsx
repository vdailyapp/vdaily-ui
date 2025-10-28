import type { Meta, StoryObj } from '@storybook/nextjs';
import { useRef } from 'react';

import { AppAlert } from '@vdailyapp/ui';
import { Button } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof AppAlert>;
type ComponentStory = StoryObj<typeof AppAlert>;

const meta: ComponentMeta = {
  title: 'UI/AppAlert',
  component: AppAlert,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  render: () => {
    const alertRef = useRef<any>(null);

    const showAlert = (type: 'success' | 'error' | 'warning' | 'info', message: string) => {
      alertRef.current?.show({ type, message });
    };

    return (
      <div>
        <div className="flex flex-col gap-4">
          <Button onClick={() => showAlert('success', 'Operation completed successfully!')}>
            Show Success Alert
          </Button>
          <Button onClick={() => showAlert('error', 'An error occurred. Please try again.')}>
            Show Error Alert
          </Button>
          <Button onClick={() => showAlert('warning', 'This action cannot be undone.')}>
            Show Warning Alert
          </Button>
          <Button onClick={() => showAlert('info', 'Here is some information for you.')}>
            Show Info Alert
          </Button>
        </div>
        <AppAlert ref={alertRef} />
      </div>
    );
  },
};
