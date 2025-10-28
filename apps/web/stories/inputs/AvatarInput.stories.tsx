import type { Meta, StoryObj } from '@storybook/nextjs';

import { AvatarInput } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof AvatarInput>;
type ComponentStory = StoryObj<typeof AvatarInput>;

const meta: ComponentMeta = {
  title: 'UI/Input/AvatarInput',
  component: AvatarInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    onChange: (file: File) => console.log('File selected:', file.name),
  },
};

export const WithInitialValue: ComponentStory = {
  args: {
    value:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    onChange: (file: File) => console.log('File selected:', file.name),
  },
};
