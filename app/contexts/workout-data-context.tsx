'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/app/lib/supabase';
import { Exercise, WeightUnit, DistanceUnit, Category, MeasurementType, Workout, DayComment } from '@/app/lib/schema';
import { useUser } from './user-context';

export const WORKOUT_COLUMNS =
  'id, date, exercise, category, weight, weight_unit, reps, distance, distance_unit, time, comment, is_pr';

// PostgREST caps each response at max_rows (supabase/config.toml)
const PAGE_SIZE = 1000;

interface WorkoutDataContextType {
  exercises: Exercise[];
  categories: Category[];
  weightUnits: WeightUnit[];
  distanceUnits: DistanceUnit[];
  measurementTypes: MeasurementType[];
  workouts: Workout[];
  dayComments: Map<string, DayComment>;
  loading: boolean;
  refetch: () => Promise<void>;
  addWorkout: (workout: Workout) => void;
  updateWorkout: (id: number, updates: Partial<Workout>) => void;
  deleteWorkout: (id: number) => void;
  setComment: (comment: DayComment) => void;
  removeComment: (date: string) => void;
}

const WorkoutDataContext = createContext<WorkoutDataContextType | undefined>(undefined);

async function fetchAllWorkouts(userId: number): Promise<Workout[]> {
  const workouts: Workout[] = [];
  for (let page = 0; ; page++) {
    const { data, error } = await supabase
      .from('workouts')
      .select(WORKOUT_COLUMNS)
      .eq('user_id', userId)
      .order('date', { ascending: false })
      .order('id', { ascending: false })
      .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1);

    if (error) throw error;
    workouts.push(...data);
    if (data.length < PAGE_SIZE) return workouts;
  }
}

export function WorkoutDataProvider({ children }: { children: React.ReactNode }) {
  const { effectiveUserId } = useUser();
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [weightUnits, setWeightUnits] = useState<WeightUnit[]>([]);
  const [distanceUnits, setDistanceUnits] = useState<DistanceUnit[]>([]);
  const [measurementTypes, setMeasurementTypes] = useState<MeasurementType[]>([]);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [dayComments, setDayComments] = useState<Map<string, DayComment>>(new Map());
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Check if Supabase is configured
      const hasUrl = process.env.NEXT_PUBLIC_SUPABASE_URL && 
        process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://placeholder.supabase.co';
      const hasKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && 
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'placeholder-key';

      if (!hasUrl || !hasKey) {
        console.warn('⚠️ Supabase not configured.');
        setLoading(false);
        return;
      }

      // Fetch reference data (not user-specific)
      const [exercisesRes, categoriesRes, weightUnitsRes, distanceUnitsRes, measurementTypesRes] = await Promise.all([
        supabase.from('exercises').select('id, name, category, measurement_type(name), categories(name)'),
        supabase.from('categories').select('*'),
        supabase.from('weight_units').select('*'),
        supabase.from('distance_units').select('*'),
        supabase.from('measurement_types').select('*')
      ]);

      if (exercisesRes.data) setExercises(exercisesRes.data as any);
      if (categoriesRes.data) setCategories(categoriesRes.data);
      if (weightUnitsRes.data) setWeightUnits(weightUnitsRes.data);
      if (distanceUnitsRes.data) setDistanceUnits(distanceUnitsRes.data);
      if (measurementTypesRes.data) setMeasurementTypes(measurementTypesRes.data);

      // Fetch user-specific data if effective user is resolved
      if (effectiveUserId) {
        const [allWorkouts, commentsRes] = await Promise.all([
          fetchAllWorkouts(effectiveUserId),
          supabase
            .from('comments')
            .select('id, date, comment')
            .eq('user_id', effectiveUserId)
        ]);

        setWorkouts(allWorkouts);
        if (commentsRes.data) {
          setDayComments(new Map(
            commentsRes.data.map(comment => [comment.date, comment])
          ));
        }
      }
    } catch (err) {
      console.error('Error fetching workout data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [effectiveUserId]);

  const addWorkout = (workout: Workout) => {
    setWorkouts(prev => [workout, ...prev]);
  };

  const updateWorkout = (id: number, updates: Partial<Workout>) => {
    setWorkouts(prev => prev.map(w => w.id === id ? { ...w, ...updates } : w));
  };

  const deleteWorkout = (id: number) => {
    setWorkouts(prev => prev.filter(w => w.id !== id));
  };

  const setComment = (comment: DayComment) => {
    setDayComments(prev => new Map(prev).set(comment.date, comment));
  };

  const removeComment = (date: string) => {
    setDayComments(prev => {
      const next = new Map(prev);
      next.delete(date);
      return next;
    });
  };

  return (
    <WorkoutDataContext.Provider
      value={{
        exercises,
        categories,
        weightUnits,
        distanceUnits,
        measurementTypes,
        workouts,
        dayComments,
        loading,
        refetch: fetchData,
        addWorkout,
        updateWorkout,
        deleteWorkout,
        setComment,
        removeComment
      }}
    >
      {children}
    </WorkoutDataContext.Provider>
  );
}

export function useWorkoutData() {
  const context = useContext(WorkoutDataContext);
  if (context === undefined) {
    throw new Error('useWorkoutData must be used within a WorkoutDataProvider');
  }
  return context;
}
