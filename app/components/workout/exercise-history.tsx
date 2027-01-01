import React from 'react';
import { Trophy, MessageSquare } from 'lucide-react';
import { SetNumberBadge } from '@/app/components/ui';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { parseIsoDate } from '@/app/lib/date';
import { groupBy } from '@/app/lib/utils';
import { SetValues } from './set-values';

interface Props {
  exerciseId: number;
}

export function ExerciseHistory({ exerciseId }: Props) {
  const { workouts } = useWorkoutData();

  const setsByDate = groupBy(
    workouts.filter(set => set.exercise === exerciseId),
    set => set.date
  );

  if (setsByDate.size === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-text-muted text-sm">No previous sets recorded</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      {[...setsByDate].map(([date, sets]) => (
        <div key={date} className="space-y-2">
          <h4 className="text-xs text-text-dim font-bold uppercase tracking-wider sticky top-0 bg-bg-secondary py-2">
            {parseIsoDate(date).toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </h4>
          <div className="space-y-2">
            {sets.map((set, idx) => (
              <div
                key={set.id}
                className="bg-bg-tertiary/30 rounded-xl"
              >
                <div className="flex items-center justify-between p-3 text-sm">
                  <div className="flex items-center gap-3">
                    <SetNumberBadge number={idx + 1} />
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex gap-3">
                      <SetValues set={set} />
                    </div>
                    {set.is_pr && (
                      <Trophy size={16} className="text-yellow-500" />
                    )}
                  </div>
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
      ))}
    </div>
  );
}
