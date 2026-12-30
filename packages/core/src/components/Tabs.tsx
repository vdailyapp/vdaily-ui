import React from 'react';
import { theme } from '../styles/theme';

interface TabsContextValue {
  value: string;
  onValueChange: (value: string) => void;
  baseId: string;
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabsContext(name: string): TabsContextValue {
  const ctx = React.useContext(TabsContext);
  if (!ctx) {
    throw new Error(`${name} must be used within a <Tabs> component.`);
  }
  return ctx;
}

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({
  defaultValue = '',
  value: controlledValue,
  onValueChange: controlledOnChange,
  children,
  style,
  ...props
}) => {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : uncontrolledValue;
  const baseId = React.useId();

  const onValueChange = React.useCallback(
    (next: string) => {
      if (!isControlled) setUncontrolledValue(next);
      controlledOnChange?.(next);
    },
    [isControlled, controlledOnChange]
  );

  const ctx = React.useMemo(() => ({ value, onValueChange, baseId }), [value, onValueChange, baseId]);

  return (
    <TabsContext.Provider value={ctx}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          fontFamily: theme.typography.fontFamily,
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
};

export type TabsListProps = React.HTMLAttributes<HTMLDivElement>;

export const TabsList: React.FC<TabsListProps> = ({ children, onKeyDown, style, ...props }) => {
  const ctx = useTabsContext('TabsList');
  const listRef = React.useRef<HTMLDivElement | null>(null);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || !listRef.current) return;

    const triggers = Array.from(
      listRef.current.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])')
    );
    if (triggers.length === 0) return;

    const currentIdx = Math.max(
      0,
      triggers.findIndex((el) => el === document.activeElement)
    );
    let nextIdx: number | null = null;

    if (event.key === 'ArrowRight') nextIdx = (currentIdx + 1) % triggers.length;
    else if (event.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + triggers.length) % triggers.length;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = triggers.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      const target = triggers[nextIdx];
      target.focus();
      const val = target.dataset.value;
      if (val !== undefined) ctx.onValueChange(val);
    }
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      onKeyDown={handleKeyDown}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        borderBottom: `1px solid ${theme.colors.border.subtle}`,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export const TabsTrigger: React.FC<TabsTriggerProps> = ({
  value,
  disabled,
  children,
  onClick,
  style,
  ...props
}) => {
  const ctx = useTabsContext('TabsTrigger');
  const selected = ctx.value === value;
  const tabId = `${ctx.baseId}-tab-${value}`;
  const panelId = `${ctx.baseId}-panel-${value}`;

  return (
    <button
      id={tabId}
      type="button"
      role="tab"
      aria-selected={selected}
      aria-controls={panelId}
      data-value={value}
      data-state={selected ? 'active' : 'inactive'}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && !disabled) ctx.onValueChange(value);
      }}
      style={{
        padding: '8px 12px',
        background: 'transparent',
        border: 'none',
        borderBottom: `2px solid ${selected ? theme.colors.accent.teal : 'transparent'}`,
        marginBottom: -1,
        fontSize: theme.typography.sizes.base,
        fontFamily: theme.typography.fontFamily,
        fontWeight: selected ? theme.typography.weights.semibold : theme.typography.weights.medium,
        color: selected ? theme.colors.accent.teal : theme.colors.text.secondary,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'color 0.15s ease, border-color 0.15s ease',
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
};

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const TabsContent: React.FC<TabsContentProps> = ({
  value,
  children,
  style,
  ...props
}) => {
  const ctx = useTabsContext('TabsContent');
  const selected = ctx.value === value;
  if (!selected) return null;

  return (
    <div
      id={`${ctx.baseId}-panel-${value}`}
      role="tabpanel"
      aria-labelledby={`${ctx.baseId}-tab-${value}`}
      tabIndex={0}
      style={{
        paddingTop: 12,
        outline: 'none',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};

Tabs.displayName = 'Tabs';
TabsList.displayName = 'TabsList';
TabsTrigger.displayName = 'TabsTrigger';
TabsContent.displayName = 'TabsContent';
