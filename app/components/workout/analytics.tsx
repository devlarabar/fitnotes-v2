import React, { useMemo } from 'react';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { Card } from '@/app/components/ui';
import { Stat } from '@/app/components/ui/stat';

interface AnalyticsStats {
  workoutDays: number;
  totalDays: number;
  workoutPercentage: number;
  totalSets: number;
  totalExercises: number;
  mostActiveDay: string;
  currentStreak: number;
  longestStreak: number;
}

export function Analytics() {
  const { workouts } = useWorkoutData();

  const stats = useMemo<AnalyticsStats>(() => {
    const today = new Date();
    const ninetyDaysAgo = new Date(today);
    ninetyDaysAgo.setDate(today.getDate() - 90);

    // Filter workouts to last 90 days
    const recentWorkouts = workouts.filter(w => {
      const workoutDate = new Date(w.date);
      return workoutDate >= ninetyDaysAgo && workoutDate <= today;
    });

    // Get unique workout dates
    const uniqueDates = new Set(recentWorkouts.map(w => w.date));
    const workoutDays = uniqueDates.size;
    const totalDays = 90;
    const workoutPercentage = totalDays > 0 
      ? Math.round((workoutDays / totalDays) * 100) 
      : 0;

    // Total sets
    const totalSets = recentWorkouts.length;

    // Total unique exercises
    const uniqueExercises = new Set(recentWorkouts.map(w => w.exercise));
    const totalExercises = uniqueExercises.size;

    // Most active day of the week
    const dayCount: Record<string, number> = {
      Sunday: 0,
      Monday: 0,
      Tuesday: 0,
      Wednesday: 0,
      Thursday: 0,
      Friday: 0,
      Saturday: 0
    };

    uniqueDates.forEach(dateStr => {
      const date = new Date(dateStr);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
      dayCount[dayName]++;
    });

    const mostActiveDay = Object.entries(dayCount).reduce((a, b) => 
      b[1] > a[1] ? b : a
    )[0];

    // Calculate streaks
    const sortedDates = Array.from(uniqueDates)
      .map(d => new Date(d))
      .sort((a, b) => a.getTime() - b.getTime());

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    if (sortedDates.length > 0) {
      // Check if today or yesterday has a workout for current streak
      const lastWorkoutDate = sortedDates[sortedDates.length - 1];
      const daysSinceLastWorkout = Math.floor(
        (today.getTime() - lastWorkoutDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (daysSinceLastWorkout <= 1) {
        currentStreak = 1;
        
        // Count backwards from the last workout
        for (let i = sortedDates.length - 2; i >= 0; i--) {
          const dayDiff = Math.floor(
            (sortedDates[i + 1].getTime() - sortedDates[i].getTime()) 
            / (1000 * 60 * 60 * 24)
          );
          
          if (dayDiff === 1) {
            currentStreak++;
          } else {
            break;
          }
        }
      }

      // Calculate longest streak
      tempStreak = 1;
      for (let i = 1; i < sortedDates.length; i++) {
        const dayDiff = Math.floor(
          (sortedDates[i].getTime() - sortedDates[i - 1].getTime()) 
          / (1000 * 60 * 60 * 24)
        );
        
        if (dayDiff === 1) {
          tempStreak++;
          longestStreak = Math.max(longestStreak, tempStreak);
        } else {
          tempStreak = 1;
        }
      }
      
      longestStreak = Math.max(longestStreak, tempStreak, currentStreak);
    }

    return {
      workoutDays,
      totalDays,
      workoutPercentage,
      totalSets,
      totalExercises,
      mostActiveDay,
      currentStreak,
      longestStreak
    };
  }, [workouts]);

  const dayUnit = (count: number) => (count === 1 ? 'day' : 'days');

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-lg font-bold text-text-primary">Last 90 days</h3>
        <p className="text-text-muted">Your workout journey at a glance</p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        <Card>
          <Stat label="Workout days" value={stats.workoutDays} unit={`/ ${stats.totalDays}`} />
        </Card>
        <Card>
          <Stat label="Active rate" value={`${stats.workoutPercentage}%`} />
        </Card>
        <Card>
          <Stat label="Total sets" value={stats.totalSets} />
        </Card>
        <Card>
          <Stat label="Unique exercises" value={stats.totalExercises} />
        </Card>
        <Card>
          <Stat
            label="Current streak"
            value={stats.currentStreak}
            unit={dayUnit(stats.currentStreak)}
          />
        </Card>
        <Card>
          <Stat
            label="Longest streak"
            value={stats.longestStreak}
            unit={dayUnit(stats.longestStreak)}
          />
        </Card>
      </div>

      {stats.workoutDays > 0 && (
        <div className="rounded-2xl bg-accent-soft px-5 py-4 text-center">
          <p className="text-text-muted">Most active day</p>
          <p className="text-3xl font-bold text-text-primary">
            {stats.mostActiveDay}
          </p>
        </div>
      )}

      {stats.workoutDays === 0 && (
        <p className="py-16 text-center text-text-muted">
          No workouts in the last 90 days. Time to get started!
        </p>
      )}
    </div>
  );
}
