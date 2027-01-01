import React from 'react';
import { InfoTip } from './info-tip';

interface Props {
  label: string;
  value: React.ReactNode;
  unit?: string;
  info?: string;
}

export function Stat({ label, value, unit, info }: Props) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-sm text-text-muted">
        {label}
        {info && <InfoTip text={info} />}
      </p>
      <p className="text-3xl font-bold text-text-primary">
        {value}
        {unit && <span className="ml-1 text-base font-normal text-text-muted">{unit}</span>}
      </p>
    </div>
  );
}
