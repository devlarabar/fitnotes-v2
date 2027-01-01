export type PaceUnit = 'km' | 'mi';

export interface RecordedSet {
  weight?: number | null;
  weightUnit?: string | null;
  reps?: number | null;
  distance?: number | null;
  distanceUnit?: string | null;
  time?: string | null;
}

export interface WeightStats {
  type: 'weight';
  maxWeight: number;
  bestReps: number;
  unit: string;
}

export interface DistanceStats {
  type: 'distance';
  maxDistance: number;
  unit: string;
  bestPaceSeconds: number | null;
  paceUnit: PaceUnit;
}

export interface TimeStats {
  type: 'time';
  maxTime: number;
}

export type PRStats = WeightStats | DistanceStats | TimeStats;
