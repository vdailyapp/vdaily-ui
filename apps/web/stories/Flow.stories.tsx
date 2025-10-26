import type { Meta, StoryObj } from '@storybook/nextjs';
import { Flow } from '@vdailyapp/ui';

type FlowMeta = Meta<typeof Flow>;
type FlowStory = StoryObj<typeof Flow>;

const meta: FlowMeta = {
  title: 'components/Flow',
  component: Flow,
  tags: ['autodocs'],
};

export default meta;

export const Default: FlowStory = {
  args: {},
  render: (args) => {
    return (
      <div className="h-[500px] w-full">
        <Flow {...args} />
      </div>
    );
  },
};
