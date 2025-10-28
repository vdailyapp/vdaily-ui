import React, { JSX, useEffect, useMemo } from 'react';
import { keyBy } from 'lodash';
import { motion } from 'motion/react';

import { cn } from '../utils';

export type Tab = {
  name: string;
  title: string;
  render: () => React.ReactNode;
};

export type TabsProps = {
  tabs?: Tab[];
  className?: string;
  activeTab?: string;
  onChange?: (key: string) => void;
};

export const Tabs = ({ tabs = [], className, activeTab: activeTabProp, onChange }: TabsProps) => {
  const [activeTab, setActiveTab] = React.useState(tabs[0].name);

  const tabMap = useMemo(() => {
    return keyBy(tabs, 'name');
  }, [tabs]);

  useEffect(() => {
    if (!activeTabProp) return;
    setActiveTab(activeTabProp);
  }, [activeTabProp]);

  return (
    <div className={className}>
      <div className="flex flex-row space-x-2 border-b-[1px] border-gray-200">
        {tabs.map((tab) => (
          <motion.div
            key={tab.name}
            className={cn(
              'relative cursor-pointer p-2',
              activeTab === tab.name && 'rounded-t-md bg-gray-200 font-bold text-[#2D3B43]',
            )}
            onClick={() => {
              setActiveTab(tab.name);
              onChange?.(tab.name);
            }}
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
      <div className="pt-2" key={activeTab}>
        {tabMap[activeTab] && tabMap[activeTab]?.render()}
      </div>
    </div>
  );
};
