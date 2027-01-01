import React from 'react';
import { Dumbbell, ChevronRight } from 'lucide-react';
import { Exercise, Workout } from '@/app/lib/schema';
import { IconContainer } from '../ui';
import { SetRow } from './set-row';

interface Props {
  exercise: Exercise;
  sets: Workout[];
  onExerciseClick: () => void;
  readOnly?: boolean;
}

export function ExerciseGroup({
  exercise,
  sets,
  onExerciseClick,
  readOnly = false
}: Props) {
  return (
    <section>
      <button
        type="button"
        className="mb-1 flex w-full items-center gap-3 py-1 text-left cursor-pointer"
        onClick={onExerciseClick}
      >
        <IconContainer size="sm">
          <Dumbbell size={16} />
        </IconContainer>
        <span className="flex min-w-0 flex-1 items-baseline gap-2">
          <span className="truncate text-lg font-bold text-text-primary">
            {exercise.name}
          </span>
          <span className="shrink-0 text-sm text-text-muted">
            {exercise.categories?.name}
          </span>
        </span>
        <ChevronRight size={20} className="text-text-muted" />
      </button>

      {sets.map((set, idx) => (
        <SetRow
          key={set.id}
          set={set}
          index={idx}
          exercise={exercise}
          readOnly={readOnly}
        />
      ))}
    </section>
  );
}
