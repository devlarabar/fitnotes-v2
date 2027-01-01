import React from 'react';
import { PillGroup } from '../ui/pill-group';

type TimeRange = '30d' | '90d' | '1y' | 'all';
type ChartType = 'line' | 'bar';

interface Props {
  timeRange: TimeRange;
  chartType: ChartType;
  onTimeRangeChange: (range: TimeRange) => void;
  onChartTypeChange: (type: ChartType) => void;
}

const TIME_RANGE_OPTIONS: { value: TimeRange; label: string }[] = [
  { value: '30d', label: '30d' },
  { value: '90d', label: '90d' },
  { value: '1y', label: '1y' },
  { value: 'all', label: 'All' },
];

const CHART_TYPE_OPTIONS: { value: ChartType; label: string }[] = [
  { value: 'line', label: 'Line' },
  { value: 'bar', label: 'Bar' },
];

export function ProgressControls({
  timeRange,
  chartType,
  onTimeRangeChange,
  onChartTypeChange
}: Props) {
  return (
    <div className="flex items-center justify-between gap-3">
      <PillGroup
        label="Time range"
        options={TIME_RANGE_OPTIONS}
        selected={timeRange}
        onChange={onTimeRangeChange}
      />
      <PillGroup
        label="Chart type"
        options={CHART_TYPE_OPTIONS}
        selected={chartType}
        onChange={onChartTypeChange}
      />
    </div>
  );
}
