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
    <div className="bg-bg-tertiary/30 rounded-2xl p-4 border border-border-primary">
      <button
        type="button"
        className={`flex w-full items-center gap-3 mb-3 text-left cursor-pointer
          hover:opacity-80 transition-opacity`}
        onClick={onExerciseClick}
      >
        <IconContainer>
          <Dumbbell size={18} />
        </IconContainer>
        <div className="flex-1">
          <h4 className="font-bold text-text-primary">{exercise.name}</h4>
          <p className="text-xs text-text-primary0 uppercase tracking-wider">
            {exercise.categories?.name}
          </p>
        </div>
        <ChevronRight size={20} className="text-text-subtle" />
      </button>

      <div className="space-y-2">
        {sets.map((set, idx) => (
          <div key={set.id} className="group">
            <SetRow
              set={set}
              index={idx}
              measurementType={exercise.measurement_type?.name}
              readOnly={readOnly}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
