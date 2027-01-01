import { cn } from '@/app/lib/utils';

interface SetNumberBadgeProps {
  number: number;
  className?: string;
}

export function SetNumberBadge({ number, className }: SetNumberBadgeProps) {
  return (
    <span
      className={cn(
        'w-5 shrink-0 text-center text-sm font-medium text-text-muted tabular-nums',
        className
      )}
    >
      {number}
    </span>
  );
}
