import type { Meta, StoryObj } from '@storybook/nextjs';

import { FileInput } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof FileInput>;
type ComponentStory = StoryObj<typeof FileInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/FileInput',
  component: FileInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    multiple: true,
  },
};

export const SingleFile: ComponentStory = {
  args: {
    multiple: false,
  },
};

export const ImagesOnly: ComponentStory = {
  args: {
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.gif'] },
    multiple: true,
  },
};

export const WithMaxSize: ComponentStory = {
  args: {
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: true,
  },
};
