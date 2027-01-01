import React, { useState } from 'react';
import { Exercise, Workout } from '@/app/lib/schema';
import { Modal } from '../ui/modal';
import { SetForm } from './set-form';
import { SetSummary } from './set-summary';
import { DeleteSetButton } from './delete-set-button';
import { useSetActions } from '@/app/hooks/use-set-actions';
import { ConfirmModal } from '@/app/components/ui/confirm-modal';

interface Props {
  set: Workout;
  index: number;
  exercise: Exercise;
  readOnly?: boolean;
}

export function SetRow({ set, index, exercise, readOnly = false }: Props) {
  const { updateSet, deleteSet } = useSetActions();
  const [isEditing, setIsEditing] = useState(false);
  const [editedSet, setEditedSet] = useState(set);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const measurementType = exercise.measurement_type?.name;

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
        description={exercise.name}
        headerAction={<DeleteSetButton danger onClick={handleDelete} />}
      >
        <SetForm
          set={editedSet}
          measurementType={measurementType}
          onUpdate={(updates) => setEditedSet(prev => ({ ...prev, ...updates }))}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      </Modal>
      <div className={`group -mx-2 flex items-center gap-1 rounded-xl px-2
        transition-colors pointer-fine:hover:bg-bg-secondary`}>
        <button
          type="button"
          disabled={readOnly}
          onClick={handleStartEdit}
          className={`flex min-w-0 flex-1 items-center gap-3 py-2.5 text-left
            enabled:cursor-pointer`}
        >
          <SetSummary set={set} index={index} />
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
