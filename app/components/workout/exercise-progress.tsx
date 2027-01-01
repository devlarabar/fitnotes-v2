import React, { useState } from 'react';
import { PRStatCard } from './pr-stat-card';
import { ProgressControls } from './progress-controls';
import { ProgressChart } from './progress-chart';
import { useExerciseProgress } from '@/app/hooks/use-exercise-progress';

interface Props {
  exerciseId: number;
  measurementType?: string;
}

type TimeRange = '30d' | '90d' | '1y' | 'all';
type ChartType = 'line' | 'bar';

export function ExerciseProgress({ exerciseId, measurementType }: Props) {
  const [timeRange, setTimeRange] = useState<TimeRange>('30d');
  const [chartType, setChartType] = useState<ChartType>('line');

  const { prStats, getChartData } = useExerciseProgress(
    exerciseId,
    measurementType
  );

  if (!prStats) {
    return (
      <p className="py-10 text-center text-text-muted">No data to show progress</p>
    );
  }

  const chartData = getChartData(timeRange);

  return (
    <div className="space-y-5">
      <PRStatCard stats={prStats} />

      <div className="space-y-5">
        <ProgressControls
          timeRange={timeRange}
          chartType={chartType}
          onTimeRangeChange={setTimeRange}
          onChartTypeChange={setChartType}
        />

        {chartData.length > 0 ? (
          <ProgressChart data={chartData} chartType={chartType} />
        ) : (
          <p className="py-10 text-center text-text-muted">
            No data for selected time range
          </p>
        )}
      </div>
    </div>
  );
}
