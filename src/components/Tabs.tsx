import React from 'react';
import clsx from 'clsx';
import './Tabs.css';

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  badge?: string | number;
}

export interface TabsProps {
  /**
   * Array of tab items
   */
  items: TabItem[];
  
  /**
   * Currently active tab ID
   */
  activeTab: string;
  
  /**
   * Callback when tab is changed
   */
  onChange: (tabId: string) => void;
  
  /**
   * Visual variant
   */
  variant?: 'default' | 'pills' | 'underline';
  
  /**
   * Size of the tabs
   */
  size?: 'sm' | 'md' | 'lg';
  
  /**
   * Whether tabs should take full width
   */
  fullWidth?: boolean;
  
  /**
   * Additional CSS class
   */
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  items,
  activeTab,
  onChange,
  variant = 'default',
  size = 'md',
  fullWidth = false,
  className,
}) => {
  const tabsClasses = clsx(
    'jl-tabs',
    `jl-tabs--${variant}`,
    `jl-tabs--${size}`,
    {
      'jl-tabs--full-width': fullWidth,
    },
    className
  );

  return (
    <div className={tabsClasses} role="tablist">
      {items.map((item) => {
        const isActive = item.id === activeTab;
        
        const tabClasses = clsx(
          'jl-tab',
          {
            'jl-tab--active': isActive,
            'jl-tab--disabled': item.disabled,
          }
        );

        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-disabled={item.disabled}
            disabled={item.disabled}
            className={tabClasses}
            onClick={() => !item.disabled && onChange(item.id)}
          >
            {item.icon && (
              <span className="jl-tab__icon">{item.icon}</span>
            )}
            <span className="jl-tab__label">{item.label}</span>
            {item.badge !== undefined && (
              <span className="jl-tab__badge">{item.badge}</span>
            )}
          </button>
        );
      })}
    </div>
  );
};

Tabs.displayName = 'Tabs';

export interface TabPanelProps {
  /**
   * Tab ID this panel belongs to
   */
  tabId: string;
  
  /**
   * Currently active tab ID
   */
  activeTab: string;
  
  /**
   * Panel content
   */
  children: React.ReactNode;
  
  /**
   * Additional CSS class
   */
  className?: string;
}

export const TabPanel: React.FC<TabPanelProps> = ({
  tabId,
  activeTab,
  children,
  className,
}) => {
  const isActive = tabId === activeTab;
  
  const panelClasses = clsx(
    'jl-tab-panel',
    {
      'jl-tab-panel--active': isActive,
    },
    className
  );

  return (
    <div
      role="tabpanel"
      aria-hidden={!isActive}
      className={panelClasses}
    >
      {children}
    </div>
  );
};

TabPanel.displayName = 'TabPanel';