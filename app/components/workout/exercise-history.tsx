import React from 'react';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { parseIsoDate } from '@/app/lib/date';
import { groupBy } from '@/app/lib/utils';
import { SetSummary } from './set-summary';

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
      <p className="py-10 text-center text-text-muted">
        No previous sets recorded
      </p>
    );
  }

  return (
    <div className="space-y-5">
      {[...setsByDate].map(([date, sets]) => (
        <section key={date}>
          <h4 className="mb-1 text-sm font-normal text-text-muted">
            {parseIsoDate(date).toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </h4>
          {sets.map((set, idx) => (
            <div key={set.id} className="flex items-center gap-3 py-2.5">
              <SetSummary set={set} index={idx} />
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
