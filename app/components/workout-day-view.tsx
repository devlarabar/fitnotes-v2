import React from 'react';
import { Workout } from '@/app/lib/schema';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { groupBy } from '@/app/lib/utils';
import { Card } from './ui';
import { ExerciseGroup } from './workout/exercise-group';

interface Props {
  sets: Workout[];
  onExerciseClick: (exerciseId: number) => void;
  readOnly?: boolean;
}

export function WorkoutDayView({ sets, onExerciseClick, readOnly = false }: Props) {
  const { exercises } = useWorkoutData();
  const setsByExercise = groupBy(sets, set => set.exercise);

  return (
    <Card className="p-6">
      <div className="space-y-4">
        {[...setsByExercise].map(([exerciseId, exerciseSets]) => {
          const exercise = exercises.find(e => e.id === exerciseId);
          return exercise && (
            <ExerciseGroup
              key={exerciseId}
              exercise={exercise}
              sets={exerciseSets}
              onExerciseClick={() => onExerciseClick(exerciseId)}
              readOnly={readOnly}
            />
          );
        })}
      </div>
    </Card>
  );
}
