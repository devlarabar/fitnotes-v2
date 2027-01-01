import React, { useState } from 'react';
import { Trash2, Trophy, MessageSquare, Save, X } from 'lucide-react';
import { Workout } from '@/app/lib/schema';
import { Button, SetNumberBadge } from '../ui';
import { Textarea } from '../ui/form/textarea';
import { SetInputs } from '../set-inputs';
import { SetValues } from './set-values';
import { useSetActions } from '@/app/hooks/use-set-actions';
import { ConfirmModal } from '@/app/components/ui/confirm-modal';

interface Props {
  set: Workout;
  index: number;
  measurementType?: string;
  readOnly?: boolean;
}

export function SetRow({ set, index, measurementType, readOnly = false }: Props) {
  const { updateSet, deleteSet } = useSetActions();
  const [isEditing, setIsEditing] = useState(false);
  const [editedSet, setEditedSet] = useState(set);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleStartEdit = () => {
    setEditedSet(set);
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
    updateSet(set, editedSet, measurementType);
  };

  const deleteModal = (
    <ConfirmModal
      open={showDeleteConfirm}
      onOpenChange={setShowDeleteConfirm}
      title="Delete this set?"
      description="This action cannot be undone."
      onConfirm={() => deleteSet(set)}
    />
  );

  if (isEditing) {
    return (
      <>
        {deleteModal}
        <div className="space-y-2 p-2 bg-accent-primary/10 rounded-xl border border-accent-primary/30">
          <div className="flex items-end gap-3">
            <div className="w-6 pb-3 text-center text-xs font-bold text-accent-secondary">
              {index + 1}
            </div>
            <SetInputs
              set={editedSet}
              measurementType={measurementType}
              onUpdate={(updates) => setEditedSet(prev => ({ ...prev, ...updates }))}
            />
            <div className="flex gap-2 mb-1.5">
              <Button
                variant="ghost"
                onClick={() => setIsEditing(false)}
                className="p-2 h-auto text-text-primary0 hover:text-text-primary"
              >
                <X size={16} />
              </Button>
              <Button
                variant="primary"
                onClick={handleSave}
                className="p-2 h-auto"
              >
                <Save size={16} />
              </Button>
            </div>
          </div>
          <Textarea
            placeholder="Add a note (optional)"
            value={editedSet.comment || ''}
            onChange={(e) => setEditedSet(prev => ({ ...prev, comment: e.target.value }))}
            className="bg-bg-tertiary border-border-primary text-text-primary"
          />
        </div>
      </>
    );
  }

  return (
    <>
      {deleteModal}
      <div className="bg-bg-secondary/50 rounded-xl">
        <div
        className={`flex items-center gap-3 p-2 transition-colors ${
          readOnly
            ? ''
            : 'cursor-pointer hover:bg-bg-secondary'
        }`}
        onClick={readOnly ? undefined : handleStartEdit}
      >
        <SetNumberBadge number={index + 1} className="bg-bg-tertiary" />
        <div className="flex-1 flex items-center gap-4 text-sm min-w-0">
          <div className="flex gap-4">
            <SetValues set={set} />
          </div>
          {set.comment && (
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <MessageSquare size={12} className="text-text-subtle shrink-0" />
              <span className="text-xs text-text-primary0 truncate">
                {set.comment}
              </span>
            </div>
          )}
        </div>
        {set.is_pr && (
          <Trophy size={16} className="text-yellow-500 shrink-0" />
        )}
        {!readOnly && (
          <Button
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              setShowDeleteConfirm(true);
            }}
            className="p-2 h-auto text-text-faint hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 size={16} />
          </Button>
        )}
      </div>
    </div>
    </>
  );
}
