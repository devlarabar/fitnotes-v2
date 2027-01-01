import React from 'react';
import { cn } from '@/app/lib/utils';

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export const Card = ({ children, className, ...props }: CardProps) => (
  <div
    className={cn("bg-bg-secondary rounded-2xl p-4", className)}
    {...props}
  >
    {children}
  </div>
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'danger-soft';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className, 
  ...props 
}: ButtonProps) => {
  const variants = {
    primary: "bg-accent-primary text-on-accent hover:opacity-90",
    secondary: "bg-bg-secondary text-text-primary hover:bg-bg-tertiary",
    ghost: "bg-transparent text-text-muted hover:bg-bg-secondary hover:text-text-primary",
    danger: "bg-danger text-on-accent hover:opacity-90",
    'danger-soft': "bg-danger-soft text-danger hover:opacity-90",
  };

  const sizes = {
    sm: "h-9 px-3 text-sm rounded-lg",
    md: "h-11 px-4 rounded-xl",
    lg: "h-13 px-6 rounded-2xl",
    icon: "p-2 rounded-full"
  };

  return (
    <button 
      className={cn(
        `font-semibold transition-colors active:opacity-80 flex items-center
        justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none
        cursor-pointer touch-manipulation select-none`,
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export const Badge = ({ children, variant = 'default' }: { children: React.ReactNode, variant?: 'default' | 'vivid' }) => {
  const variants = {
    default: "bg-bg-secondary text-text-muted",
    vivid: "bg-accent-soft text-accent-primary",
  };

  return (
    <span className={cn("px-2 py-0.5 rounded-md text-xs font-medium", variants[variant])}>
      {children}
    </span>
  );
};

export const SectionHeader = ({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) => (
  <div className="mb-6 flex items-start justify-between">
    <div>
      <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
      {subtitle && <p className="text-text-muted text-sm">{subtitle}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
);

// Re-export cn utility for convenience
export { cn } from '@/app/lib/utils';

// Re-export new components
export { Spinner, SpinnerInline } from './spinner';
export { SetNumberBadge } from './set-number-badge';
export { IconContainer } from './icon-container';
export { FormInput } from './form-input';
export { FormSelect } from './form-select';
