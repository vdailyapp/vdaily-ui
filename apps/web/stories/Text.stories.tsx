import type { Meta, StoryObj } from '@storybook/nextjs';

import { Text } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Text>;
type ComponentStory = StoryObj<typeof Text>;

const meta: ComponentMeta = {
  title: 'UI/Text',
  component: Text,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    children: 'This is a text component',
  },
};

export const Copyable: ComponentStory = {
  args: {
    children: 'Click to copy this text',
    copyable: true,
  },
};

export const CopyableWithCustomConfig: ComponentStory = {
  args: {
    children: 'Custom copyable text',
    copyable: {
      text: 'This is the copied text',
      tooltipText: 'Copy to clipboard',
      copiedTooltipText: 'Copied successfully!',
      onCopy: () => console.log('Text was copied!'),
    },
  },
};
