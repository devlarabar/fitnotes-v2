import React from 'react';
import { Workout } from '@/app/lib/schema';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { unitName } from '@/app/lib/units';
import { formatSeconds, timeToSeconds } from '@/app/lib/time';
import { cn } from '@/app/lib/utils';

interface Props {
  set: Workout;
}

const cellClassName = 'w-22 shrink-0 whitespace-nowrap';
const unitClassName = 'text-sm text-text-muted';

export function SetValues({ set }: Props) {
  const { weightUnits, distanceUnits } = useWorkoutData();

  return (
    <>
      {set.weight !== null && (
        <span className={cellClassName}>
          <span className="text-xl font-bold text-accent-primary">{set.weight}</span>{' '}
          <span className={unitClassName}>{unitName(weightUnits, set.weight_unit)}</span>
        </span>
      )}
      {set.reps !== null && (
        <span className={cellClassName}>
          <span className="text-xl font-bold text-text-primary">{set.reps}</span>{' '}
          <span className={unitClassName}>reps</span>
        </span>
      )}
      {set.distance !== null && (
        <span className={cellClassName}>
          <span className="text-xl font-bold text-accent-primary">{set.distance}</span>{' '}
          <span className={unitClassName}>{unitName(distanceUnits, set.distance_unit)}</span>
        </span>
      )}
      {set.time && (
        <span
          className={cn(cellClassName, 'text-xl font-bold tabular-nums', {
            'text-accent-primary': set.distance === null,
            'text-text-primary': set.distance !== null,
          })}
        >
          {formatSeconds(timeToSeconds(set.time))}
        </span>
      )}
    </>
  );
}
