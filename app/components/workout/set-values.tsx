import React from 'react';
import { Workout } from '@/app/lib/schema';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { unitName } from '@/app/lib/units';

interface Props {
  set: Workout;
}

export function SetValues({ set }: Props) {
  const { weightUnits, distanceUnits } = useWorkoutData();

  return (
    <>
      {set.weight !== null && (
        <span className="font-bold text-accent-secondary">
          {set.weight} {unitName(weightUnits, set.weight_unit)}
        </span>
      )}
      {set.reps !== null && (
        <span className="text-text-secondary">{set.reps} reps</span>
      )}
      {set.distance !== null && (
        <span className="font-bold text-accent-secondary">
          {set.distance} {unitName(distanceUnits, set.distance_unit)}
        </span>
      )}
      {set.time && (
        <span className="text-text-secondary">{set.time}</span>
      )}
    </>
  );
}
