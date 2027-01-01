'use client';

import { toast } from 'sonner';
import { supabase } from '@/app/lib/supabase';
import { useUser } from '@/app/contexts/user-context';
import {
  useWorkoutData,
  WORKOUT_COLUMNS,
} from '@/app/contexts/workout-data-context';
import { Exercise, SetFields, Workout } from '@/app/lib/schema';
import { normalizeTimeForDb } from '@/app/lib/time';
import {
  isPersonalRecord,
  toRecordedSet,
  withPersonalRecords,
} from '@/app/lib/personal-records';

const toDbFields = (
  fields: SetFields,
  measurementType?: string
): SetFields => ({
  weight: fields.weight || null,
  weight_unit: fields.weight_unit || null,
  reps: fields.reps || null,
  distance: fields.distance || null,
  distance_unit: fields.distance_unit || null,
  time: normalizeTimeForDb(fields.time, measurementType),
  comment: fields.comment || null,
});

const reportFailure = (message: string, error: unknown) => {
  console.error(message, error);
  toast.error(message);
};

export function useSetActions() {
  const { effectiveUserId } = useUser();
  const {
    workouts, weightUnits, distanceUnits,
    addWorkout, updateWorkout, deleteWorkout,
  } = useWorkoutData();

  const saveSet = async (exercise: Exercise, fields: SetFields, date: string) => {
    if (!effectiveUserId) {
      toast.error('Sign in again to save sets');
      return;
    }

    const dbFields = toDbFields(fields, exercise.measurement_type?.name);
    const previousSets = workouts
      .filter(set => set.exercise === exercise.id)
      .map(set => toRecordedSet(set, weightUnits, distanceUnits));
    const newSet = {
      ...dbFields,
      date,
      exercise: exercise.id,
      category: exercise.category ?? null,
      is_pr: isPersonalRecord(
        toRecordedSet(dbFields, weightUnits, distanceUnits),
        previousSets
      ),
      user_id: effectiveUserId,
    };
    const tempId = -Date.now();
    addWorkout({ ...newSet, id: tempId });

    const { data, error } = await supabase
      .from('workouts')
      .insert(newSet)
      .select(WORKOUT_COLUMNS)
      .single();

    if (error) {
      deleteWorkout(tempId);
      reportFailure('Failed to save set', error);
      return;
    }
    updateWorkout(tempId, data);
  };

  const updateSet = async (
    original: Workout,
    fields: SetFields,
    measurementType?: string
  ) => {
    const dbFields = toDbFields(fields, measurementType);
    const before = workouts.filter(set => set.exercise === original.exercise);
    const after = withPersonalRecords(
      before.map(set => set.id === original.id ? { ...set, ...dbFields } : set),
      weightUnits,
      distanceUnits
    );
    const hasChanged = (index: number) => after[index].id === original.id
      || after[index].is_pr !== Boolean(before[index].is_pr);
    const changed = after.filter((_, index) => hasChanged(index));
    changed.forEach(set => updateWorkout(set.id, set));

    const idsWithFlag = (isPr: boolean) => changed
      .filter(set => set.is_pr === isPr)
      .map(set => set.id);
    const results = await Promise.all([
      supabase.from('workouts').update(dbFields).eq('id', original.id),
      ...[true, false]
        .filter(isPr => idsWithFlag(isPr).length > 0)
        .map(isPr => supabase
          .from('workouts')
          .update({ is_pr: isPr })
          .in('id', idsWithFlag(isPr))),
    ]);

    const failed = results.find(result => result.error);
    if (failed) {
      before
        .filter((_, index) => hasChanged(index))
        .forEach(set => updateWorkout(set.id, set));
      reportFailure('Failed to update set', failed.error);
    }
  };

  const deleteSet = async (set: Workout) => {
    deleteWorkout(set.id);

    const { error } = await supabase
      .from('workouts')
      .delete()
      .eq('id', set.id);

    if (error) {
      addWorkout(set);
      reportFailure('Failed to delete set', error);
    }
  };

  return { saveSet, updateSet, deleteSet };
}
