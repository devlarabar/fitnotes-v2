import { supabase } from './supabase';
import { isPersonalRecord } from './personal-records';
import { RecordedSet } from './personal-records.types';

interface PreviousSetRow {
  weight: number | null;
  reps: number | null;
  distance: number | null;
  time: string | null;
  weight_units: { name: string } | null;
  distance_units: { name: string } | null;
}

const PAGE_SIZE = 1000;

export async function checkIsPR(
  exerciseId: number,
  userId: number,
  candidate: RecordedSet
): Promise<boolean> {
  try {
    const previousSets: RecordedSet[] = [];
    let page = 0;
    let hasMore = true;

    while (hasMore) {
      const { data, error } = await supabase
        .from('workouts')
        .select(
          'weight, reps, distance, time, weight_units(name), distance_units(name)'
        )
        .eq('exercise', exerciseId)
        .eq('user_id', userId)
        .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1)
        .returns<PreviousSetRow[]>();

      if (error) throw error;

      previousSets.push(...data.map(row => ({
        weight: row.weight,
        weightUnit: row.weight_units?.name,
        reps: row.reps,
        distance: row.distance,
        distanceUnit: row.distance_units?.name,
        time: row.time,
      })));
      hasMore = data.length === PAGE_SIZE;
      page++;
    }

    return isPersonalRecord(candidate, previousSets);
  } catch (err) {
    console.error('Error checking PR:', err);
    return false;
  }
}
