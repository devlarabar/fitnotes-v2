import React, { useState } from 'react';
import { Trophy, MessageSquare } from 'lucide-react';
import { Workout } from '@/app/lib/schema';
import { SetNumberBadge } from '../ui';
import { Modal } from '../ui/modal';
import { SetForm } from './set-form';
import { SetValues } from './set-values';
import { DeleteSetButton } from './delete-set-button';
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

  const handleDelete = () => {
    setIsEditing(false);
    setShowDeleteConfirm(true);
  };

  return (
    <>
      <ConfirmModal
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        title="Delete this set?"
        description="This action cannot be undone."
        onConfirm={() => deleteSet(set)}
      />
      <Modal
        open={isEditing}
        onOpenChange={setIsEditing}
        title={`Edit set ${index + 1}`}
        headerAction={<DeleteSetButton onClick={handleDelete} />}
      >
        <SetForm
          set={editedSet}
          measurementType={measurementType}
          onUpdate={(updates) => setEditedSet(prev => ({ ...prev, ...updates }))}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      </Modal>
      <div className="flex items-center gap-3 p-2 bg-bg-secondary/50 rounded-xl">
        <button
          type="button"
          disabled={readOnly}
          onClick={handleStartEdit}
          className={`flex-1 flex items-center gap-3 min-w-0 text-left rounded-lg
            enabled:cursor-pointer`}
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
        </button>
        {!readOnly && (
          <DeleteSetButton
            revealOnHover
            onClick={() => setShowDeleteConfirm(true)}
          />
        )}
      </div>
    </>
  );
}
