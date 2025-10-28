import React, { JSX, useEffect, useMemo } from 'react';
import { keyBy } from 'lodash';
import { motion } from 'motion/react';

import { cn } from '../utils';

export type Tab = {
  name: string;
  title: string;
  render: () => React.ReactNode;
};

export type TabVariant = 'underline' | 'pills' | 'enclosed';

export type TabsProps = {
  tabs?: Tab[];
  className?: string;
  activeTab?: string;
  onChange?: (key: string) => void;
  /**
   * Visual variant of the tabs
   * @default 'underline'
   */
  variant?: TabVariant;
};

export const Tabs = ({ tabs = [], className, activeTab: activeTabProp, onChange, variant = 'underline' }: TabsProps) => {
  const [activeTab, setActiveTab] = React.useState(tabs[0].name);

  const tabMap = useMemo(() => {
    return keyBy(tabs, 'name');
  }, [tabs]);

  useEffect(() => {
    if (!activeTabProp) return;
    setActiveTab(activeTabProp);
  }, [activeTabProp]);

  // Variant-specific styles
  const getContainerStyles = () => {
    switch (variant) {
      case 'pills':
        return 'flex flex-row space-x-2 p-1 bg-gray-100 rounded-lg w-fit';
      case 'enclosed':
        return 'flex flex-row border-b-[1px] border-gray-200';
      case 'underline':
      default:
        return 'flex flex-row space-x-2 border-b-[1px] border-gray-200';
    }
  };

  const getTabStyles = (isActive: boolean) => {
    switch (variant) {
      case 'pills':
        return cn(
          'relative cursor-pointer px-4 py-2 rounded-md transition-colors duration-200',
          isActive ? 'bg-white font-semibold text-[#2D3B43] shadow-sm' : 'text-gray-600 hover:text-gray-900',
        );
      case 'enclosed':
        return cn(
          'relative cursor-pointer px-4 py-2 border-t-[1px] border-l-[1px] border-r-[1px] border-gray-200 transition-colors duration-200',
          isActive
            ? 'bg-white font-semibold text-[#2D3B43] border-b-[1px] border-b-white -mb-[1px] rounded-t-md'
            : 'bg-gray-50 text-gray-600 hover:bg-gray-100 rounded-t-md',
        );
      case 'underline':
      default:
        return cn(
          'relative cursor-pointer p-2',
          isActive && 'rounded-t-md bg-gray-200 font-bold text-[#2D3B43]',
        );
    }
  };

  const showUnderline = variant === 'underline';

  return (
    <div className={className}>
      <div className={getContainerStyles()}>
        {tabs.map((tab) => (
          <motion.div
            key={tab.name}
            className={getTabStyles(activeTab === tab.name)}
            onClick={() => {
              setActiveTab(tab.name);
              onChange?.(tab.name);
            }}
          >
            {tab.title}
            {activeTab === tab.name && showUnderline && (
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
