import React from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '../ui';
import { cn } from '@/app/lib/utils';

interface Props {
  onClick: () => void;
  revealOnHover?: boolean;
}

export function DeleteSetButton({ onClick, revealOnHover = false }: Props) {
  return (
    <Button
      variant="ghost"
      aria-label="Delete set"
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      className={cn(
        'p-2 h-auto text-text-faint hover:text-red-400 transition-opacity',
        {
          'pointer-fine:opacity-0 group-hover:opacity-100 focus-visible:opacity-100':
            revealOnHover,
        }
      )}
    >
      <Trash2 size={16} />
    </Button>
  );
}
