import React from 'react';
import { Stat } from '../ui/stat';
import { formatSeconds } from '@/app/lib/time';
import { PRStats } from '@/app/lib/personal-records.types';

interface Props {
  stats: PRStats;
}

export function PRStatCard({ stats }: Props) {
  return (
    <div className="grid grid-cols-2 gap-4 rounded-2xl bg-accent-soft px-5 py-4">
      {stats.type === 'weight' && (
        <>
          <Stat
            label="Max weight"
            value={stats.maxWeight}
            unit={stats.unit}
            info="The heaviest weight you've lifted for this exercise"
          />
          <Stat
            label="Best reps"
            value={stats.bestReps}
            info="Most reps completed at your max weight"
          />
        </>
      )}
      {stats.type === 'distance' && (
        <>
          <Stat
            label="Longest distance"
            value={stats.maxDistance}
            unit={stats.unit}
            info="The farthest distance you've covered"
          />
          {stats.bestPaceSeconds !== null && (
            <Stat
              label="Best pace"
              value={formatSeconds(stats.bestPaceSeconds)}
              unit={`/${stats.paceUnit}`}
              info="Your fastest pace over any distance"
            />
          )}
        </>
      )}
      {stats.type === 'time' && (
        <Stat
          label="Longest time"
          value={formatSeconds(stats.maxTime)}
          info="The longest duration you've held this exercise"
        />
      )}
    </div>
  );
}
