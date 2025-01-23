import React, { JSX, useMemo } from 'react';
import { keyBy } from 'lodash';
import { motion } from 'motion/react';

import { cn } from '../utils';

export type Tab = {
  name: string;
  title: string;
  render: () => JSX.Element;
};

export type TabsProps = {
  tabs: Tab[];
};

export const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = React.useState(tabs[0].name);

  const tabMap = useMemo(() => {
    return keyBy(tabs, 'name');
  }, [tabs]);

  return (
    <div className="px-3 py-2">
      <div className="flex flex-row space-x-2 border-b-[1px] border-gray-200">
        {tabs.map((tab) => (
          <motion.div
            key={tab.name}
            className={cn(
              'relative cursor-pointer p-2',
              activeTab === tab.name && 'rounded-t-md bg-gray-200 font-bold text-[#2D3B43]',
            )}
            onClick={() => setActiveTab(tab.name)}
          >
            {tab.title}
            {activeTab === tab.name && (
              <motion.div
                layoutId="underline"
                className={cn('absolute bottom-0 left-0 right-0 h-[2px] bg-[#2D3B43]')}
              />
            )}
          </motion.div>
        ))}
      </div>
      <div className="pt-2">{tabMap[activeTab].render()}</div>
    </div>
  );
};
