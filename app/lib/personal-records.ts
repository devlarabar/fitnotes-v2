import { timeToSeconds } from './time';
import {
  DEFAULT_DISTANCE_UNIT,
  DEFAULT_WEIGHT_UNIT,
  paceUnitFor,
  toKilograms,
  toMetres,
  unitName,
} from './units';
import { DistanceUnit, SetFields, WeightUnit, Workout } from './schema';
import {
  DistanceStats,
  PRStats,
  RecordedSet,
  WeightStats,
} from './personal-records.types';

// Treats e.g. 110 lbs (49.9 kg) and 50 kg as the same weight
const WEIGHT_MATCH_TOLERANCE_KG = 0.2;

const weightUnitOf = (set: RecordedSet) =>
  set.weightUnit ?? DEFAULT_WEIGHT_UNIT;
const distanceUnitOf = (set: RecordedSet) =>
  set.distanceUnit ?? DEFAULT_DISTANCE_UNIT;
const kilogramsOf = (set: RecordedSet) =>
  toKilograms(set.weight ?? 0, weightUnitOf(set));
const metresOf = (set: RecordedSet) =>
  toMetres(set.distance ?? 0, distanceUnitOf(set));
const secondsOf = (set: RecordedSet) =>
  set.time ? timeToSeconds(set.time) : 0;
const secondsPerMetre = (set: RecordedSet) =>
  secondsOf(set) / metresOf(set);
const isTimedDistance = (set: RecordedSet) =>
  metresOf(set) > 0 && secondsOf(set) > 0;
const isSameWeight = (set: RecordedSet, kilograms: number) =>
  Math.abs(kilogramsOf(set) - kilograms) <= WEIGHT_MATCH_TOLERANCE_KG;

export const toRecordedSet = (
  set: SetFields,
  weightUnits: WeightUnit[],
  distanceUnits: DistanceUnit[]
): RecordedSet => ({
  weight: set.weight,
  weightUnit: unitName(weightUnits, set.weight_unit),
  reps: set.reps,
  distance: set.distance,
  distanceUnit: unitName(distanceUnits, set.distance_unit),
  time: set.time,
});

function isWeightRecord(candidate: RecordedSet, previous: RecordedSet[]) {
  const candidateKg = kilogramsOf(candidate);
  const maxKg = Math.max(...previous.map(kilogramsOf));
  if (candidateKg > maxKg + WEIGHT_MATCH_TOLERANCE_KG) return true;

  const repsAtWeight = previous
    .filter(set => isSameWeight(set, candidateKg))
    .map(set => set.reps ?? 0);
  return repsAtWeight.length > 0 &&
    (candidate.reps ?? 0) > Math.max(...repsAtWeight);
}

function isDistanceRecord(candidate: RecordedSet, previous: RecordedSet[]) {
  if (metresOf(candidate) > Math.max(...previous.map(metresOf))) return true;
  if (!isTimedDistance(candidate)) return false;

  const bestPace = Math.min(
    ...previous.filter(isTimedDistance).map(secondsPerMetre)
  );
  return secondsPerMetre(candidate) < bestPace;
}

export function isPersonalRecord(
  candidate: RecordedSet,
  previous: RecordedSet[]
): boolean {
  if (previous.length === 0) return true;
  if (candidate.reps) return isWeightRecord(candidate, previous);
  if (candidate.distance) {
    return isDistanceRecord(candidate, previous);
  }
  if (candidate.time) {
    return secondsOf(candidate) > Math.max(...previous.map(secondsOf));
  }
  return false;
}

// Sets arrive newest-first (cache order); reversed + stable date sort = logging order
export function withPersonalRecords(
  sets: Workout[],
  weightUnits: WeightUnit[],
  distanceUnits: DistanceUnit[]
): Workout[] {
  const chronological = [...sets]
    .reverse()
    .sort((first, second) => first.date.localeCompare(second.date));
  const recorded = chronological.map(
    set => toRecordedSet(set, weightUnits, distanceUnits)
  );
  const recordIds = new Set(chronological
    .filter((_, index) =>
      isPersonalRecord(recorded[index], recorded.slice(0, index)))
    .map(set => set.id));

  return sets.map(set => ({ ...set, is_pr: recordIds.has(set.id) }));
}

function getWeightStats(history: RecordedSet[]): WeightStats {
  const heaviest = history.reduce((best, set) =>
    kilogramsOf(set) > kilogramsOf(best) ? set : best
  );
  const heaviestKg = kilogramsOf(heaviest);
  const bestReps = Math.max(
    ...history
      .filter(set => isSameWeight(set, heaviestKg))
      .map(set => set.reps ?? 0)
  );
  return {
    type: 'weight',
    maxWeight: heaviest.weight ?? 0,
    bestReps,
    unit: weightUnitOf(heaviest),
  };
}

function getDistanceStats(history: RecordedSet[]): DistanceStats {
  const longest = history.reduce((best, set) =>
    metresOf(set) > metresOf(best) ? set : best
  );
  const fastest = history
    .filter(isTimedDistance)
    .reduce<RecordedSet | null>((best, set) =>
      best && secondsPerMetre(best) <= secondsPerMetre(set) ? best : set,
    null);
  const paceUnit = paceUnitFor(distanceUnitOf(fastest ?? longest));
  const bestPaceSeconds = fastest
    ? Math.round(secondsPerMetre(fastest) * toMetres(1, paceUnit))
    : null;

  return {
    type: 'distance',
    maxDistance: longest.distance ?? 0,
    unit: distanceUnitOf(longest),
    bestPaceSeconds,
    paceUnit,
  };
}

export function getPersonalRecordStats(
  history: RecordedSet[],
  measurementType?: string
): PRStats | null {
  if (history.length === 0) return null;
  if (measurementType === 'time') {
    return { type: 'time', maxTime: Math.max(...history.map(secondsOf)) };
  }
  if (measurementType === 'distance') return getDistanceStats(history);
  return getWeightStats(history);
}
