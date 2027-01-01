import React from 'react';
import { cn } from '@/app/lib/utils';

interface Tab<Id extends string> {
  id: Id;
  label: string;
}

interface Props<Id extends string> {
  tabs: Tab<Id>[];
  active: Id;
  onChange: (id: Id) => void;
}

export function UnderlineTabs<Id extends string>({
  tabs,
  active,
  onChange,
}: Props<Id>) {
  return (
    <div role="tablist" className="flex border-b border-border-primary">
      {tabs.map(tab => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={tab.id === active}
          onClick={() => onChange(tab.id)}
          className={cn(
            `-mb-px flex-1 border-b-2 py-3 text-base font-semibold
            transition-colors cursor-pointer touch-manipulation`,
            {
              'border-accent-primary text-accent-primary': tab.id === active,
              'border-transparent text-text-muted hover:text-text-primary':
                tab.id !== active,
            }
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
