import React from 'react';
import { cn } from '@/app/lib/utils';

interface Option<Value extends string> {
  value: Value;
  label: string;
}

interface Props<Value extends string> {
  label: string;
  options: Option<Value>[];
  selected: Value;
  onChange: (value: Value) => void;
}

export function PillGroup<Value extends string>({
  label,
  options,
  selected,
  onChange,
}: Props<Value>) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-1">
      {options.map(option => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={option.value === selected}
          onClick={() => onChange(option.value)}
          className={cn(
            'h-10 rounded-xl px-4 text-sm font-semibold transition-colors cursor-pointer',
            {
              'bg-accent-soft text-accent-primary': option.value === selected,
              'text-text-muted hover:text-text-primary': option.value !== selected,
            }
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
