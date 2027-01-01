import React from 'react';
import { ChevronRight } from 'lucide-react';
import { IconContainer } from './icon-container';

interface Props {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

export function ListRow({ icon, label, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-4 border-b border-border-primary
        py-2.5 text-left cursor-pointer touch-manipulation transition-colors
        hover:bg-bg-secondary/60`}
    >
      <IconContainer size="lg" className="font-bold">
        {icon}
      </IconContainer>
      <span className="flex-1 text-lg font-medium text-text-primary">{label}</span>
      <ChevronRight size={20} className="text-text-muted" />
    </button>
  );
}
