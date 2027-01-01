import React from 'react';
import { Trophy } from 'lucide-react';
import { Workout } from '@/app/lib/schema';
import { SetNumberBadge } from '../ui';
import { SetValues } from './set-values';

interface Props {
  set: Workout;
  index: number;
}

export function SetSummary({ set, index }: Props) {
  return (
    <>
      <SetNumberBadge number={index + 1} />
      <SetValues set={set} />
      {set.comment && (
        <span className="min-w-0 truncate text-sm text-text-muted">
          {set.comment}
        </span>
      )}
      {set.is_pr && (
        <Trophy
          size={16}
          aria-label="Personal record"
          className="ml-auto shrink-0 text-trophy"
        />
      )}
    </>
  );
}
