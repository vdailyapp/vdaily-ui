import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DateRangeInput } from '@vdailyapp/ui';

type DateRangeInputMeta = Meta<typeof DateRangeInput>;
type DateRangeInputStory = StoryObj<typeof DateRangeInput>;

const meta: DateRangeInputMeta = {
  title: 'components/DateRangeInput',
  component: DateRangeInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: DateRangeInputStory = {
  args: {},
  render: (args) => {
    const [value, setValue] = useState();
    return (
      <DateRangeInput
        value={value}
        onChange={(e) => {
          console.log('Selected date range:', e);
          setValue(e);
        }}
        {...args}
      />
    );
  },
};
