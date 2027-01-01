import React from 'react';
import { cn } from '@/app/lib/utils';
import { fieldLabelClassName, fieldSurfaceClassName } from './field-styles';

interface FormInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function FormInput({
  label,
  className,
  ...props
}: FormInputProps) {
  return (
    <label className="block">
      <span className={fieldLabelClassName}>{label}</span>
      <input
        className={cn(
          fieldSurfaceClassName,
          'h-12 w-full px-4 text-base',
          className
        )}
        {...props}
      />
    </label>
  );
}
