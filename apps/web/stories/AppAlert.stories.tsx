import type { Meta, StoryObj } from '@storybook/react';

import { Button, AppAlert } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof AppAlert>;
type ComponentStory = StoryObj<typeof AppAlert>;

const meta: ComponentMeta = {
  title: 'UI/AppAlert',
  component: AppAlert,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {},
  render: () => {
    return (
      <div>
        <AppAlert></AppAlert>
        <Button
          variant="primary"
          onClick={() => {
            AppAlert.show({
              message: 'lorem ipsum dolor sit amet consectetur',
            });
          }}
        >
          Click me
        </Button>
      </div>
    );
  },
};
