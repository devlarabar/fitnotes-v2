import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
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

// Safari lacks `field-sizing: content`, so grow the textarea to fit manually
const fitToContent = (textarea: HTMLTextAreaElement | null) => {
  if (!textarea) return;
  textarea.style.height = 'auto';
  textarea.style.height = `${textarea.scrollHeight}px`;
};

export function DayComment({ date, initialComment, readOnly = false }: Props) {
  const { effectiveUserId } = useUser();
  const { setComment, removeComment } = useWorkoutData();
  const savedText = initialComment?.comment ?? '';
  const [value, setValue] = useState(savedText);

  const restore = (message: string, error: unknown) => {
    if (initialComment) setComment(initialComment);
    else removeComment(date);
    setValue(savedText);
    console.error(message, error);
    toast.error(message);
  };

  const handleBlur = async () => {
    const comment = value.trim();
    if (comment === savedText) return;

    if (!effectiveUserId) {
      toast.error('Sign in again to save notes');
      return;
    }

    if (!comment) {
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
    <label className="flex items-start gap-3 border-b border-border-primary pb-4">
      <MessageSquare size={18} className="mt-0.5 shrink-0 text-text-primary" />
      <textarea
        ref={fitToContent}
        rows={1}
        aria-label="Day note"
        value={value}
        readOnly={readOnly}
        placeholder={readOnly ? 'No day note' : 'Add day note'}
        onChange={(e) => {
          setValue(e.target.value);
          fitToContent(e.target);
        }}
        onBlur={handleBlur}
        className={`min-w-0 flex-1 resize-none overflow-hidden bg-transparent
          text-base text-text-primary outline-none placeholder:text-text-muted`}
      />
    </label>
  );
}
