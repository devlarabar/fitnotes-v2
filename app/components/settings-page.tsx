import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from './ui';
import { DetailRow } from './ui/detail-row';
import { signOut } from '@/app/lib/auth';
import { downloadUserDataExport } from '@/app/lib/export-data';
import { toast } from 'sonner';
import { Download, Sun } from 'lucide-react';
import { useAuth } from '@/app/hooks/use-auth';
import { useUser } from '@/app/contexts/user-context';
import { useTheme } from '@/app/contexts/theme-context';

export function SettingsPage() {
  const router = useRouter();
  const { user: authUser } = useAuth();
  const { user: dbUser } = useUser();
  const { theme, toggleTheme } = useTheme();
  const [exporting, setExporting] = useState(false);

  const handleExport = async (userId: number) => {
    setExporting(true);
    try {
      await downloadUserDataExport(userId);
    } catch (err) {
      console.error('Error exporting data:', err);
      toast.error('Export failed. Try again.');
    } finally {
      setExporting(false);
    }
  };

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

      {dbUser && (
        <DetailRow
          label="Your data"
          action={
            <Button
              variant="secondary"
              onClick={() => handleExport(dbUser.id)}
              disabled={exporting}
            >
              <Download size={18} />
              {exporting ? 'Exporting...' : 'Export'}
            </Button>
          }
        >
          JSON file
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
