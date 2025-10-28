import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs';
import { FlatList, useInfinitiveScroll } from '@vdailyapp/ui';

type InfinitiveScrollMeta = Meta<any>;
type InfinitiveScrollStory = StoryObj<any>;

const meta: InfinitiveScrollMeta = {
  title: 'components/InfinitiveScroll',
  tags: ['autodocs'],
};

export default meta;

export const Default = () => {
  const [data, setData] = useState(Array.from({ length: 100 }));

  const ref = useInfinitiveScroll({
    fetchPage: async () => {
      // Simulate fetching data
      setData((prevData) => [...prevData, ...Array.from({ length: 20 })]);
      console.log('Fetching more data...');
      return new Promise((resolve) => setTimeout(resolve, 1000));
    },
    canFetchMore: true,
  });

  return (
    <div className="relative  overflow-scroll bg-blue-200">
      {data.map((_, index) => (
        <div key={index} className="border-b border-gray-200 p-4">
          Item {index + 1}
        </div>
      ))}

      <FlatList
        className="h-[100px]"
        data={data}
        renderItem={(item) => {
          return <div className="border-b border-gray-200 p-4">Item {item.index + 1}</div>;
        }}
        rowHeight={50}
      ></FlatList>

      <div
        ref={ref}
        className="pointer-events-none absolute bottom-0 left-0 h-[10px] w-full bg-red-200 opacity-0"
      ></div>
    </div>
  );
};
