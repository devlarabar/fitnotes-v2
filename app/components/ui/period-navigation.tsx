import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './index';

interface Props {
  title: string;
  onPrevious: () => void;
  onNext: () => void;
  onToday?: () => void;
}

export function PeriodNavigation({ title, onPrevious, onNext, onToday }: Props) {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Previous"
        onClick={onPrevious}
        className="justify-self-start"
      >
        <ChevronLeft size={24} />
      </Button>

      <h2 className="text-2xl font-bold text-text-primary">{title}</h2>

      <div className="flex items-center justify-self-end gap-1">
        {onToday && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onToday}
            className="text-accent-primary hover:text-accent-primary"
          >
            Today
          </Button>
        )}
        <Button variant="ghost" size="icon" aria-label="Next" onClick={onNext}>
          <ChevronRight size={24} />
        </Button>
      </div>
    </div>
  );
}
