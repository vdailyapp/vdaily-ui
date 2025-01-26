import type { Meta, StoryObj } from '@storybook/react';
import { Button, SubmitterButton } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Button>;
type ComponentStory = StoryObj<typeof Button>;

// Define metadata for the story
const meta: ComponentMeta = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
};

export default meta;

// Define a primary story for the Button component
export const Primary: ComponentStory = {
  args: {
    title: 'Click Me c',
    onClick: () => alert('Button clicked!'),
    disabled: false,
    color: '#FFF',
  },
};

export const Submitter: ComponentStory = {
  render: (args) => {
    return <SubmitterButton />;
  },
};
