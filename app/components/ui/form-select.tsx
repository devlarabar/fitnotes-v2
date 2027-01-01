import React from 'react';
import { Triangle } from 'lucide-react';
import { cn } from '@/app/lib/utils';
import { fieldLabelClassName, fieldSurfaceClassName } from './field-styles';

interface FormSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: Array<{ id: number; name: string }>;
  placeholder?: string;
}

export function FormSelect({
  label,
  options,
  placeholder,
  className,
  ...props
}: FormSelectProps) {
  return (
    <label className="block">
      <span className={fieldLabelClassName}>{label}</span>
      <span className={cn(fieldSurfaceClassName, 'relative flex h-12 items-center')}>
        <select
          className={cn(
            `h-full w-full appearance-none bg-transparent pl-4 pr-10 text-base
            outline-none cursor-pointer disabled:cursor-not-allowed
            disabled:opacity-50`,
            className
          )}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>
        <Triangle
          size={9}
          className={`pointer-events-none absolute right-4 rotate-180 fill-current
            text-text-muted`}
        />
      </span>
    </label>
  );
}
