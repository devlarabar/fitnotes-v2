import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/app/lib/utils';

// 16px text so iOS doesn't zoom on focus
export const setFieldControlClassName =
  'flex-1 min-w-0 bg-transparent text-base font-bold text-text-primary outline-none placeholder:text-text-faint';

interface Props {
  label: string;
  icon?: LucideIcon;
  className?: string;
  children: React.ReactNode;
}

export function SetField({ label, icon: Icon, className, children }: Props) {
  return (
    <label className={cn('block last:odd:col-span-2', className)}>
      <span className="block text-[10px] font-black text-text-subtle uppercase tracking-tighter mb-1 px-1">
        {label}
      </span>
      <span className={`flex h-11 items-center gap-2 px-3 rounded-xl bg-bg-primary
        border border-border-primary focus-within:border-accent-primary transition-all`}>
        {Icon && <Icon size={14} className="text-text-subtle shrink-0" />}
        {children}
      </span>
    </label>
  );
}
