import React from 'react';

interface Props {
  label: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export function DetailRow({ label, children, action }: Props) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm text-text-muted">{label}</p>
        <p className="text-lg text-text-primary">{children}</p>
      </div>
      {action}
    </div>
  );
}
