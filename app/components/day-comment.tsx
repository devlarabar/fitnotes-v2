import { useState } from 'react';
import { MessageSquare, Save, X } from 'lucide-react';
import { Button, Card } from './ui';
import { Textarea } from './ui/form/textarea';
import { supabase } from '@/app/lib/supabase';
import { toast } from 'sonner';
import { DayComment as DayCommentType } from '@/app/lib/schema';
import { useUser } from '@/app/contexts/user-context';
import { useWorkoutData } from '@/app/contexts/workout-data-context';

interface Props {
  date: string; // YYYY-MM-DD format
  initialComment: DayCommentType | undefined;
  readOnly?: boolean;
}

export function DayComment({ date, initialComment, readOnly = false }: Props) {
  const { effectiveUserId } = useUser();
  const { setComment, removeComment } = useWorkoutData();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');

  const restore = (message: string, error: unknown) => {
    if (initialComment) setComment(initialComment);
    else removeComment(date);
    console.error(message, error);
    toast.error(message);
  };

  const handleStartEdit = () => {
    setEditValue(initialComment?.comment || '');
    setIsEditing(true);
  };

  const handleSave = async () => {
    setIsEditing(false);
    const comment = editValue.trim();

    if (!effectiveUserId) {
      toast.error('Sign in again to save notes');
      return;
    }

    if (!comment) {
      if (!initialComment) return;
      removeComment(date);
      const { error } = await supabase
        .from('comments')
        .delete()
        .match({ date, user_id: effectiveUserId });
      if (error) restore('Failed to delete note', error);
      return;
    }

    setComment({ id: initialComment?.id ?? -Date.now(), date, comment });
    const { data, error } = await supabase
      .from('comments')
      .upsert(
        { date, comment, user_id: effectiveUserId },
        { onConflict: 'date,user_id' }
      )
      .select('id')
      .single();

    if (error) restore('Failed to save note', error);
    else setComment({ id: data.id, date, comment });
  };

  return (
    <Card className={`transition-all ${isEditing ? 'h-auto' : 'h-24 overflow-hidden'}`}>
      <div className={`p-0 h-full ${!isEditing ? 'overflow-y-auto' : ''}`}>
        {isEditing ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-text-secondary">
              <MessageSquare size={16} />
              Day Note
            </div>
            <Textarea
              placeholder="Add a note for this day..."
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              className={`bg-bg-tertiary border-border-primary text-text-primary 
                resize-none`}
              autoFocus
            />
            <div className="flex gap-2">
              <Button
                variant="ghost"
                onClick={() => setIsEditing(false)}
                className="flex-1"
              >
                <X size={16} />
                Cancel
              </Button>
              <Button
                variant="accent"
                onClick={handleSave}
                className="flex-1"
              >
                <Save size={16} />
                Save
              </Button>
            </div>
          </div>
        ) : initialComment ? (
          <div
            className={`flex items-start gap-3 h-full ${
              readOnly ? '' : 'cursor-pointer'
            }`}
            onClick={readOnly ? undefined : handleStartEdit}
          >
            <MessageSquare size={16} className="text-text-dim mt-0.5 shrink-0" />
            <p className="flex-1 text-sm text-text-secondary italic">
              {initialComment.comment}
            </p>
          </div>
        ) : readOnly ? (
          <div className="w-full h-full flex items-center justify-center gap-2 text-text-faint">
            <MessageSquare size={16} />
            <span className="text-sm">No day note</span>
          </div>
        ) : (
          <button
            onClick={handleStartEdit}
            className={`w-full h-full flex items-center justify-center
              gap-2 text-text-dim hover:text-text-secondary transition-colors`}
          >
            <MessageSquare size={16} />
            <span className="text-sm hover:cursor-pointer">Add day note</span>
          </button>
        )}
      </div>
    </Card>
  );
}
