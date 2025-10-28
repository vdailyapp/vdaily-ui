import type { Meta, StoryObj } from '@storybook/nextjs';

import { Button } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Button>;
type ComponentStory = StoryObj<typeof Button>;

const meta: ComponentMeta = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    children: 'Default Button',
  },
};

export const Primary: ComponentStory = {
  args: {
    children: 'Primary Button',
    variant: 'primary',
  },
};

export const Secondary: ComponentStory = {
  args: {
    children: 'Secondary Button',
    variant: 'secondary',
  },
};

export const Ghost: ComponentStory = {
  args: {
    children: 'Ghost Button',
    variant: 'ghost',
  },
};

export const Danger: ComponentStory = {
  args: {
    children: 'Danger Button',
    variant: 'danger',
  },
};

export const Success: ComponentStory = {
  args: {
    children: 'Success Button',
    variant: 'success',
  },
};

export const Loading: ComponentStory = {
  args: {
    children: 'Loading Button',
    loading: true,
  },
};

export const Sizes: ComponentStory = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

export const WithIcons: ComponentStory = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Button
        startIcon={
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        }
      >
        With Start Icon
      </Button>
      <Button
        endIcon={
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        }
      >
        With End Icon
      </Button>
    </div>
  ),
};

export const FullWidth: ComponentStory = {
  args: {
    children: 'Full Width Button',
    fullWidth: true,
  },
};

export const Disabled: ComponentStory = {
  args: {
    children: 'Disabled Button',
    disabled: true,
  },
};
