import type { Meta, StoryObj } from '@storybook/nextjs';
import { Shadcn } from '@vdailyapp/ui';
const Switch = Shadcn.Switch;

type SwitchMeta = Meta<typeof Switch>;
type SwitchStory = StoryObj<typeof Switch>;

const meta: SwitchMeta = {
  title: 'Shadcn/Switch',
  component: Switch,
  tags: ['autodocs'],
  argTypes: {
    defaultChecked: {
      control: 'boolean',
      description: 'Initial checked state of the switch.',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the switch is disabled.',
    },
  },
};

export default meta;

// Default Story
export const Default: SwitchStory = {
  args: {
    defaultChecked: false,
    disabled: false,
  },
};

// Disabled Variant Story
export const Disabled: SwitchStory = {
  args: {
    defaultChecked: true,
    disabled: true,
  },
};
