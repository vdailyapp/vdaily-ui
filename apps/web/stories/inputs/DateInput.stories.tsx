import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DateInput } from '@vdailyapp/ui';

type DateInputMeta = Meta<typeof DateInput>;
type DateInputStory = StoryObj<typeof DateInput>;

const meta: DateInputMeta = {
  title: 'components/DateInput',
  component: DateInput,
  tags: ['autodocs'],
  args: {
    placeholder: 'Select date',
    value: null,
    onChange: (date: Date | null) => {
      console.log('Selected date:', date);
    },
  },
  argTypes: {
    dateFormat: {
      control: {
        type: 'text',
      },
      description: 'Format of the date displayed in the input',
    },
  },
};

export default meta;

export const Default: DateInputStory = {
  // args: {
  //   dateFormat: 'DD/MM/YYYY',
  // },
  render: (args) => {
    const [date, setDate] = useState<string>('');
    return (
      <DateInput
        value={date}
        onChange={(v) => {
          console.log('Selected date:', v);
          setDate(v);
        }}
        dateFormat="MM/YYYY"
      />
    );
  },
};
