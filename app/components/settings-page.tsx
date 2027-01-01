import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from './ui';
import { DetailRow } from './ui/detail-row';
import { signOut } from '@/app/lib/auth';
import { toast } from 'sonner';
import { Sun } from 'lucide-react';
import { useAuth } from '@/app/hooks/use-auth';
import { useUser } from '@/app/contexts/user-context';
import { useTheme } from '@/app/contexts/theme-context';

export function SettingsPage() {
  const router = useRouter();
  const { user: authUser } = useAuth();
  const { user: dbUser } = useUser();
  const { theme, toggleTheme } = useTheme();

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast.error('Failed to sign out');
      return;
    }
    toast.success('Signed out successfully');
    router.push('/auth');
  };

  return (
    <div className="space-y-5">
      <div className="pb-2 pt-4 text-center">
        <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-muted">v2.0.0 (Next.js + Supabase)</p>
      </div>

      <DetailRow
        label="Appearance"
        action={
          <Button variant="secondary" onClick={toggleTheme}>
            <Sun size={18} />
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </Button>
        }
      >
        {theme === 'dark' ? 'Dark mode' : 'Light mode'}
      </DetailRow>

      <DetailRow label="Account">{authUser?.email}</DetailRow>

      {dbUser && <DetailRow label="Role">{dbUser.role}</DetailRow>}

      {dbUser?.first_name && (
        <DetailRow label="Name">
          {dbUser.first_name} {dbUser.last_name}
        </DetailRow>
      )}

      <Button
        variant="danger-soft"
        size="lg"
        onClick={handleSignOut}
        className="w-full"
      >
        Sign out
      </Button>
    </div>
  );
}
