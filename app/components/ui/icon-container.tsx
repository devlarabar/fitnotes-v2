import { cn } from '@/app/lib/utils';
import { ReactNode } from 'react';

interface IconContainerProps {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary';
  className?: string;
}

const sizeClasses = {
  sm: 'w-8 h-8',
  md: 'w-9 h-9',
  lg: 'w-10 h-10'
};

const variantClasses = {
  primary: 'bg-accent-soft text-accent-primary',
  secondary: 'bg-bg-secondary text-text-muted'
};

export function IconContainer({
  children,
  size = 'md',
  variant = 'primary',
  className
}: IconContainerProps) {
  return (
    <div
      className={cn(
        'rounded-xl flex shrink-0 items-center justify-center',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      {children}
    </div>
  );
}
