import { PaceUnit } from './personal-records.types';
import { DistanceUnit, WeightUnit } from './schema';

const KILOGRAMS_PER_UNIT: Record<string, number> = {
  kg: 1,
  lbs: 0.45359237,
};

const METRES_PER_UNIT: Record<string, number> = {
  m: 1,
  km: 1000,
  mi: 1609.344,
  yd: 0.9144,
};

const PACE_UNIT_BY_DISTANCE_UNIT: Record<string, PaceUnit> = {
  m: 'km',
  km: 'km',
  mi: 'mi',
  yd: 'mi',
};

// Matches the tracker's default units (first row of each seeded unit table)
export const DEFAULT_WEIGHT_UNIT = 'kg';
export const DEFAULT_DISTANCE_UNIT = 'km';

export function unitName(
  units: (WeightUnit | DistanceUnit)[],
  id: number | null
): string | undefined {
  return units.find(unit => unit.id === id)?.name;
}

export function toKilograms(weight: number, unitName: string): number {
  const factor = KILOGRAMS_PER_UNIT[unitName];
  if (factor === undefined) {
    throw new Error(`Unknown weight unit: ${unitName}`);
  }
  return weight * factor;
}

export function toMetres(distance: number, unitName: string): number {
  const factor = METRES_PER_UNIT[unitName];
  if (factor === undefined) {
    throw new Error(`Unknown distance unit: ${unitName}`);
  }
  return distance * factor;
}

export function paceUnitFor(distanceUnitName: string): PaceUnit {
  const paceUnit = PACE_UNIT_BY_DISTANCE_UNIT[distanceUnitName];
  if (paceUnit === undefined) {
    throw new Error(`Unknown distance unit: ${distanceUnitName}`);
  }
  return paceUnit;
}
