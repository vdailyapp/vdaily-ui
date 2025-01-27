import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from '@vdailyapp/ui';

const meta: Meta<typeof Avatar> = {
  title: 'UI/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Size of the avatar',
    },
    src: {
      control: { type: 'text' },
      description: 'URL of the avatar image',
    },
    title: {
      control: { type: 'text' },
      description: 'Alt text for the avatar (also used for fallback initials)',
    },
    showBorder: {
      control: { type: 'boolean' },
      description: 'Whether to show border around avatar',
    },
    status: {
      control: { type: 'select' },
      options: [undefined, 'online', 'offline', 'away'],
      description: 'Status indicator to show on avatar',
    },
    enablePreview: {
      control: { type: 'boolean' },
      description: 'Enable image preview on click',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
  args: {
    size: 'md',
    src: 'https://avataaars.io/?avatarStyle=Circle&topType=LongHairStraight&accessoriesType=Blank&hairColor=BrownDark&facialHairType=Blank&clotheType=BlazerShirt&eyeType=Default&eyebrowType=Default&mouthType=Default&skinColor=Light',
    title: 'John Doe',
    showBorder: true,
    enablePreview: false,
  },
};

export const WithStatus: Story = {
  args: {
    ...Default.args,
    status: 'online',
  },
};

export const WithPreview: Story = {
  args: {
    ...Default.args,
    enablePreview: true,
  },
};

export const CustomSize: Story = {
  args: {
    ...Default.args,
    size: 80,
  },
};

export const WithoutBorder: Story = {
  args: {
    ...Default.args,
    showBorder: false,
  },
};

export const WithFallback: Story = {
  args: {
    ...Default.args,
    src: 'invalid-image-url.jpg',
    title: 'John Doe',
  },
};
