import React from 'react';
import { Trophy, MessageSquare } from 'lucide-react';
import { Workout } from '@/app/lib/schema';
import { SetNumberBadge } from '../ui';
import { SetValues } from './set-values';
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
    <div className="space-y-2 pt-4 border-t border-border-primary">
      <p className="text-xs text-text-dim font-bold uppercase tracking-wider">
        {label}
      </p>
      <div className="space-y-2">
        {sets.map((set, idx) => (
          <div
            key={set.id}
            className={`group rounded-xl cursor-pointer transition-colors ${
              editingSetId === set.id
                ? 'bg-accent-primary/20 border border-accent-primary/50'
                : 'bg-bg-tertiary/30 hover:bg-bg-tertiary/50'
            }`}
            onClick={() => onEdit(set)}
          >
            <div className="flex items-center gap-3 p-3">
              <SetNumberBadge number={idx + 1} />
              <div className="flex-1 flex gap-3 text-sm">
                <SetValues set={set} />
              </div>
              {set.is_pr && (
                <Trophy size={16} className="text-yellow-500" />
              )}
              <DeleteSetButton revealOnHover onClick={() => onDelete(set)} />
            </div>
            {set.comment && (
              <div className="px-3 pb-3 pt-0">
                <div className="flex items-start gap-1.5">
                  <MessageSquare size={12} className="text-text-subtle shrink-0 mt-0.5" />
                  <p className="text-xs text-text-muted italic">{set.comment}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
