import React from 'react';
import { Workout } from '@/app/lib/schema';
import { cn } from '@/app/lib/utils';
import { SetSummary } from './set-summary';
import { DeleteSetButton } from './delete-set-button';

interface Props {
  sets: Workout[];
  date: Date;
  editingSetId: number | undefined;
  onEdit: (set: Workout) => void;
  onDelete: (set: Workout) => void;
}

export function TodaySetsList({ sets, date, editingSetId, onEdit, onDelete }: Props) {
  if (sets.length === 0) return null;

  const isToday = date.toDateString() === new Date().toDateString();
  const dateLabel = isToday
    ? 'today'
    : date.toLocaleDateString('en-US', {
      month: 'short', day: 'numeric'
    });
  const count = sets.length;
  const label = `${count} set${count !== 1 ? 's' : ''} for ${dateLabel}`;

  return (
    <div className="pt-2">
      <p className="mb-1 text-sm text-text-muted">{label}</p>
      {sets.map((set, idx) => (
        <div
          key={set.id}
          className={cn('-mx-2 flex items-center gap-1 rounded-xl px-2 transition-colors', {
            'bg-accent-soft': editingSetId === set.id,
            'hover:bg-bg-secondary': editingSetId !== set.id,
          })}
        >
          <button
            type="button"
            onClick={() => onEdit(set)}
            className="flex min-w-0 flex-1 items-center gap-3 py-2.5 text-left cursor-pointer"
          >
            <SetSummary set={set} index={idx} />
          </button>
          <DeleteSetButton onClick={() => onDelete(set)} />
        </div>
      ))}
    </div>
  );
}
