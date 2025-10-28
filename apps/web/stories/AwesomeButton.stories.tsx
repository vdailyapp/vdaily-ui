import type { Meta, StoryObj } from '@storybook/nextjs';

import { AwesomeButton } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof AwesomeButton>;
type ComponentStory = StoryObj<typeof AwesomeButton>;

const meta: ComponentMeta = {
  title: 'UI/AwesomeButton',
  component: AwesomeButton,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    children: 'Awesome Button',
    onClick: () => console.log('Awesome button clicked!'),
  },
};

export const MultipleButtons: ComponentStory = {
  render: () => (
    <div className="flex gap-4">
      <AwesomeButton onClick={() => console.log('First button clicked!')}>
        First Button
      </AwesomeButton>
      <AwesomeButton onClick={() => console.log('Second button clicked!')}>
        Second Button
      </AwesomeButton>
      <AwesomeButton onClick={() => console.log('Third button clicked!')}>
        Third Button
      </AwesomeButton>
    </div>
  ),
};
