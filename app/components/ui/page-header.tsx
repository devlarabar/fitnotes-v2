import React from 'react';

interface Props {
  title: string;
  subtitle?: React.ReactNode;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
}

export function PageHeader({ title, subtitle, leading, trailing }: Props) {
  return (
    <div className="flex items-center gap-3">
      {leading}
      <div className="min-w-0 flex-1">
        <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
        {subtitle}
      </div>
      {trailing}
    </div>
  );
}
