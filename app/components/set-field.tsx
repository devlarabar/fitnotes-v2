import React from 'react';
import { cn } from '@/app/lib/utils';
import {
  fieldLabelClassName,
  fieldSurfaceClassName,
} from './ui/field-styles';

const setNumberTextClassName =
  'min-w-0 text-center text-2xl font-bold placeholder:text-text-faint';

export const setNumberInputClassName = cn(
  fieldSurfaceClassName,
  setNumberTextClassName,
  'h-12 w-full'
);

export const setTimeBoxClassName = cn(
  fieldSurfaceClassName,
  'flex h-12 items-center justify-center'
);

export const setTimePartClassName = cn(
  setNumberTextClassName,
  'w-10 bg-transparent outline-none'
);

interface Props {
  label: string;
  className?: string;
  children: React.ReactNode;
}

export function SetField({ label, className, children }: Props) {
  return (
    <label className={cn('block', className)}>
      <span className={fieldLabelClassName}>{label}</span>
      {children}
    </label>
  );
}
