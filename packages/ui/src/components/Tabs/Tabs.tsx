import React, { useEffect, useMemo } from 'react';
import { keyBy } from 'lodash';
import { motion } from 'motion/react';

import { cn } from '../utils';

/**
 * Represents a single tab in the Tabs component.
 */
export type Tab = {
  /** Unique identifier for the tab */
  name: string;
  /** Display title for the tab */
  title: string;
  /** Function that renders the content of the tab */
  render: () => React.ReactNode;
};

/**
 * Available visual variants for the Tabs component.
 */
export type TabVariant = 'underline' | 'pills' | 'enclosed';

/**
 * Props for the Tabs component.
 */
export type TabsProps = {
  /** Array of tabs to display */
  tabs?: Tab[];
  /** Additional CSS classes for the container */
  className?: string;
  /** Name of the currently active tab */
  activeTab?: string;
  /** Callback fired when the active tab changes */
  onChange?: (key: string) => void;
  /**
   * Visual variant of the tabs
   * @default 'underline'
   */
  variant?: TabVariant;
};

/**
 * A flexible Tabs component with multiple visual variants and smooth animations.
 *
 * @example
 * ```tsx
 * const tabs = [
 *   { name: 'tab1', title: 'Tab 1', render: () => <div>Content 1</div> },
 *   { name: 'tab2', title: 'Tab 2', render: () => <div>Content 2</div> },
 * ];
 *
 * <Tabs tabs={tabs} variant="pills" onChange={(key) => console.log(key)} />
 * ```
 */
export const Tabs = ({
  tabs = [],
  className,
  activeTab: activeTabProp,
  onChange,
  variant = 'underline',
}: TabsProps) => {
  const [activeTab, setActiveTab] = React.useState(tabs[0]?.name || '');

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
        return 'flex flex-row space-x-1 p-1 bg-slate-100 rounded-lg w-fit shadow-sm';
      case 'enclosed':
        return 'flex flex-row border-b border-slate-200';
      case 'underline':
      default:
        return 'flex flex-row space-x-2 border-b border-slate-200';
    }
  };

  const getTabStyles = (isActive: boolean) => {
    switch (variant) {
      case 'pills':
        return cn(
          'relative cursor-pointer px-4 py-2 rounded-md transition-all duration-200',
          isActive
            ? 'bg-white font-semibold text-slate-900 shadow-sm'
            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200',
        );
      case 'enclosed':
        return cn(
          'relative cursor-pointer px-4 py-2 border-t border-l border-r border-slate-200 transition-all duration-200',
          isActive
            ? 'bg-white font-semibold text-slate-900 border-b border-b-white -mb-px rounded-t-md'
            : 'bg-slate-50 text-slate-600 hover:bg-slate-100 rounded-t-md',
        );
      case 'underline':
      default:
        return cn(
          'relative cursor-pointer px-3 py-2 rounded-t-md transition-all duration-200',
          isActive ? 'bg-slate-200 font-bold text-slate-900' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100',
        );
    }
  };

  const showUnderline = variant === 'underline';

  return (
    <div className={className}>
      <div className={getContainerStyles()} role="tablist">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.name;
          return (
            <motion.div
              key={tab.name}
              className={getTabStyles(isActive)}
              onClick={() => {
                setActiveTab(tab.name);
                onChange?.(tab.name);
              }}
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              id={`tab-${tab.name}`}
            >
              {tab.title}
              {isActive && showUnderline && (
                <motion.div
                  layoutId="underline"
                  className={cn('absolute bottom-0 left-0 right-0 h-0.5 bg-slate-900')}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
      <div className="pt-4" key={activeTab} role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
        {tabMap[activeTab]?.render()}
      </div>
    </div>
  );
};
