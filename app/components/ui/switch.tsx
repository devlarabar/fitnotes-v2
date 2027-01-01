import React from 'react';
import { cn } from '@/app/lib/utils';

interface Props {
  checked: boolean;
  onChange: () => void;
  label: string;
  disabled?: boolean;
}

export function Switch({ checked, onChange, label, disabled }: Props) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      disabled={disabled}
      className={cn(
        `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full
        transition-colors cursor-pointer disabled:opacity-50`,
        {
          'bg-accent-primary': checked,
          'bg-text-subtle': !checked,
        }
      )}
    >
      <span
        className={cn(
          'inline-block h-5 w-5 rounded-full bg-switch-thumb shadow-sm transition-transform duration-200',
          {
            'translate-x-5.5': checked,
            'translate-x-0.5': !checked,
          }
        )}
      />
    </button>
  );
}
