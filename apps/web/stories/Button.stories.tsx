import type { Meta, StoryObj } from '@storybook/react';

import { Button } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Button>;
type ComponentStory = StoryObj<typeof Button>;

const meta: ComponentMeta = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger', 'success', 'outline', 'link'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'icon'],
    },
    rounded: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full'],
    },
  },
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

export const Outline: ComponentStory = {
  args: {
    children: 'Outline Button',
    variant: 'outline',
  },
};

export const Link: ComponentStory = {
  args: {
    children: 'Link Button',
    variant: 'link',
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

export const IconButton: ComponentStory = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="icon" variant="primary">
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </Button>
      <Button size="icon" variant="secondary">
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </Button>
      <Button size="icon" variant="ghost">
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </Button>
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
      <Button
        startIcon={
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        }
        endIcon={
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        }
      >
        With Both Icons
      </Button>
    </div>
  ),
};

export const RoundedVariants: ComponentStory = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Button rounded="none">None</Button>
      <Button rounded="sm">Small</Button>
      <Button rounded="md">Medium</Button>
      <Button rounded="lg">Large</Button>
      <Button rounded="xl">Extra Large</Button>
      <Button rounded="2xl">2XL (Default)</Button>
      <Button rounded="full">Full</Button>
    </div>
  ),
};

export const AllVariants: ComponentStory = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4 items-center">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
      <div className="flex gap-4 items-center">
        <Button variant="danger">Danger</Button>
        <Button variant="success">Success</Button>
        <Button variant="outline">Outline</Button>
      </div>
      <div className="flex gap-4 items-center">
        <Button variant="link">Link</Button>
      </div>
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

export const LoadingStates: ComponentStory = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Button loading variant="primary">Loading Primary</Button>
      <Button loading variant="secondary">Loading Secondary</Button>
      <Button loading variant="outline">Loading Outline</Button>
      <Button loading size="icon" variant="primary">
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </Button>
    </div>
  ),
};