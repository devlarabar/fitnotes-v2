import React from 'react';
import { X } from 'lucide-react';
import { Category } from '@/app/lib/schema';
import { Button } from './ui';
import { ListRow } from './ui/list-row';
import { PageHeader } from './ui/page-header';

interface Props {
  categories: Category[];
  onSelect: (category: Category) => void;
  onClose: () => void;
}

export function CategorySelector({ categories, onSelect, onClose }: Props) {
  const sortedCategories = [...categories].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="space-y-4">
      <PageHeader
        title="Select category"
        leading={
          <Button variant="ghost" size="icon" aria-label="Close" onClick={onClose}>
            <X size={22} />
          </Button>
        }
      />

      <div>
        {sortedCategories.map(category => (
          <ListRow
            key={category.id}
            icon={category.name.charAt(0)}
            label={category.name}
            onClick={() => onSelect(category)}
          />
        ))}
      </div>
    </div>
  );
}
