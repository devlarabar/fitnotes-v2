import React from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '../ui';
import { cn } from '@/app/lib/utils';

interface Props {
  onClick: () => void;
  revealOnHover?: boolean;
  danger?: boolean;
}

export function DeleteSetButton({
  onClick,
  revealOnHover = false,
  danger = false,
}: Props) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Delete set"
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      className={cn('transition-opacity', {
        'text-danger hover:text-danger': danger,
        'text-text-muted hover:text-danger': !danger,
        'pointer-fine:opacity-0 group-hover:opacity-100 focus-visible:opacity-100':
          revealOnHover,
      })}
    >
      <Trash2 size={18} />
    </Button>
  );
}
