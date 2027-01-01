import React from 'react';
import {
  Tooltip,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer
} from 'recharts';

interface ChartData {
  date: string;
  value: number;
}

interface Props {
  data: ChartData[];
  chartType: 'line' | 'bar';
}

const ACCENT = 'var(--color-accent-primary)';

const axisProps = {
  axisLine: false,
  tickLine: false,
  stroke: 'var(--color-text-muted)',
  tick: { fill: 'var(--color-text-muted)', fontSize: 13 },
};

const tooltipStyle = {
  backgroundColor: 'var(--color-bg-primary)',
  border: '1px solid var(--color-border-primary)',
  borderRadius: '12px',
  color: 'var(--color-text-primary)',
};

export function ProgressChart({ data, chartType }: Props) {
  if (!data || data.length === 0) {
    return (
      <p className="flex h-64 items-center justify-center text-text-muted">
        No data available
      </p>
    );
  }

  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        {chartType === 'line' ? (
          <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
            <CartesianGrid vertical={false} stroke="var(--color-border-primary)" />
            <XAxis dataKey="date" {...axisProps} />
            <YAxis {...axisProps} domain={['auto', 'auto']} />
            <Tooltip
              contentStyle={tooltipStyle}
              cursor={{ stroke: 'var(--color-text-subtle)' }}
            />
            <Line
              type="linear"
              dataKey="value"
              stroke={ACCENT}
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 7, fill: ACCENT, stroke: 'none' }}
            />
          </LineChart>
        ) : (
          <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
            <CartesianGrid vertical={false} stroke="var(--color-border-primary)" />
            <XAxis dataKey="date" {...axisProps} />
            <YAxis {...axisProps} />
            <Tooltip
              contentStyle={tooltipStyle}
              cursor={{ fill: 'var(--color-bg-secondary)' }}
            />
            <Bar dataKey="value" fill={ACCENT} radius={[6, 6, 0, 0]} />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
