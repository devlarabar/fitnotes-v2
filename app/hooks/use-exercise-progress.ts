import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { timeToSeconds } from '@/app/lib/time';
import { parseIsoDate } from '@/app/lib/date';
import {
  getPersonalRecordStats,
  toRecordedSet,
} from '@/app/lib/personal-records';

type TimeRange = '30d' | '90d' | '1y' | 'all';

export function useExerciseProgress(
  exerciseId: number,
  measurementType?: string
) {
  const { workouts, weightUnits, distanceUnits } = useWorkoutData();
  const history = workouts
    .filter(set => set.exercise === exerciseId)
    .sort((first, second) => first.date.localeCompare(second.date));
  const recordedSets = history.map(
    set => toRecordedSet(set, weightUnits, distanceUnits)
  );

  const getFilteredData = (timeRange: TimeRange) => {
    const now = new Date();
    const cutoffDate = new Date();

    switch (timeRange) {
      case '30d':
        cutoffDate.setDate(now.getDate() - 30);
        break;
      case '90d':
        cutoffDate.setDate(now.getDate() - 90);
        break;
      case '1y':
        cutoffDate.setFullYear(now.getFullYear() - 1);
        break;
      case 'all':
        return history;
    }

    return history.filter(w => parseIsoDate(w.date) >= cutoffDate);
  };

  const getChartData = (timeRange: TimeRange) => {
    const filtered = getFilteredData(timeRange);

    const grouped = filtered.reduce((acc, set) => {
      const existing = acc.find(d => d.date === set.date);

      let value = 0;
      if (measurementType === 'distance') {
        value = set.distance || 0;
      } else if (measurementType === 'time') {
        value = set.time ? timeToSeconds(set.time) : 0;
      } else {
        value = set.weight || 0;
      }

      if (!existing) {
        acc.push({ date: set.date, value });
      } else if (value > existing.value) {
        existing.value = value;
      }

      return acc;
    }, [] as { date: string; value: number }[]);

    return grouped.map(d => ({
      date: parseIsoDate(d.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      }),
      value: d.value
    }));
  };

  return {
    prStats: getPersonalRecordStats(recordedSets, measurementType),
    getChartData
  };
}
