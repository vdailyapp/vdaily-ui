import { useCallback, useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { FlatList } from '@vdailyapp/ui';
import { TextInput } from '@vdailyapp/ui';
import { Text } from '@vdailyapp/ui';
import { allIconName, Icon } from '@vdailyapp/ui';

type Story = StoryObj<typeof Icon>;

const meta: Meta<typeof Icon> = {
  title: 'ui/Icon',
  component: Icon,
  tags: ['autodocs'],
};

export default meta;

export const Default: Story = {
  args: {
    name: 'FaHome:fa5',
    fontSize: 50,
    width: 0,
    className: 'text-2xl',
  },
};

export const AllIcon = (args: any) => {
  const [value, setValue] = useState('');

  const renderItem = useCallback(({ item, index }: { item: string; index: number }) => {
    return (
      <div className="flex flex-col items-center">
        <Icon className="text-2xl" name={item} />
        <Text>{item}</Text>
      </div>
    );
  }, []);
  const keyExtractor = useCallback((item: string, index: number) => {
    return item;
  }, []);

  const searchResult = useMemo(() => {
    // search lower case
    const search = value.toLowerCase();
    return allIconName.filter((str) => {
      console.log(str, search);
      return str.toLowerCase().includes(search.toLowerCase());
    });
  }, [value]);

  return (
    <div className="flex h-screen w-screen flex-col">
      <div className="sticky top-0 col-span-12 bg-white px-5 py-5">
        <TextInput value={value} onChange={(value) => setValue(value)} />
      </div>

      <div className="w-screen flex-1">
        <FlatList
          data={searchResult}
          rowHeight={80}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          columnCount={5}
        />
      </div>
    </div>
  );
};
