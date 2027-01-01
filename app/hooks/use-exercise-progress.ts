import { useState, useEffect } from 'react';
import { supabase } from '@/app/lib/supabase';
import { Workout } from '@/app/lib/schema';
import { useUser } from '@/app/contexts/user-context';
import { timeToSeconds } from '@/app/lib/time';
import { getPersonalRecordStats } from '@/app/lib/personal-records';

type TimeRange = '30d' | '90d' | '1y' | 'all';

export function useExerciseProgress(
  exerciseId: number,
  measurementType?: string
) {
  const { effectiveUserId } = useUser();
  const [history, setHistory] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (effectiveUserId) {
      fetchHistory();
    }
  }, [exerciseId, effectiveUserId]);

  const fetchHistory = async () => {
    try {
      if (!effectiveUserId) {
        setLoading(false);
        return;
      }

      setLoading(true);
      const { data, error } = await supabase
        .from('workouts')
        .select(`
          id,
          date,
          weight,
          reps,
          distance,
          time,
          is_pr,
          weight_units(name),
          distance_units(name)
        `)
        .eq('exercise', exerciseId)
        .eq('user_id', effectiveUserId)
        .order('date', { ascending: true });

      if (error) throw error;

      const workouts = (data || []).map((item: any) => ({
        id: item.id,
        date: item.date,
        exercise: exerciseId,
        category: 0,
        weight: item.weight,
        reps: item.reps,
        distance: item.distance,
        time: item.time,
        is_pr: item.is_pr,
        weight_units: item.weight_units 
          ? { name: item.weight_units.name } 
          : undefined,
        distance_units: item.distance_units 
          ? { name: item.distance_units.name } 
          : undefined
      }));

      setHistory(workouts);
    } catch (err) {
      console.error('Error fetching history:', err);
    } finally {
      setLoading(false);
    }
  };

  const recordedSets = history.map(set => ({
    weight: set.weight,
    weightUnit: set.weight_units?.name,
    reps: set.reps,
    distance: set.distance,
    distanceUnit: set.distance_units?.name,
    time: set.time,
  }));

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

    return history.filter(w => new Date(w.date) >= cutoffDate);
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
      date: new Date(d.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      }),
      value: d.value
    }));
  };

  return {
    loading,
    prStats: getPersonalRecordStats(recordedSets, measurementType),
    getChartData
  };
}
