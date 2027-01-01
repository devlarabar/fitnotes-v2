'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthForm } from '@/app/components/auth/auth-form';
import { signIn, signUp, getSettings } from '@/app/lib/auth';
import { toast } from 'sonner';
import { CenteredSpinner } from '@/app/components/ui/spinner';

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [signupsEnabled, setSignupsEnabled] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSettings() {
      const settings = await getSettings();
      if (settings) {
        setSignupsEnabled(settings.signups_enabled);
      }
      setLoading(false);
    }
    fetchSettings();
  }, []);

  const handleAuth = async (email: string, password: string) => {
    const { data, error } = mode === 'signin'
      ? await signIn(email, password)
      : await signUp(email, password);

    if (error) {
      toast.error(error.message);
      return;
    }

    if (mode === 'signup') {
      toast.success('Account created! Please check your email to verify.');
    } else {
      toast.success('Welcome back!');
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center 
      justify-center px-6"
    >
      <div className="w-full max-w-sm">
        {loading ? (
          <CenteredSpinner />
        ) : (
          <>
            <AuthForm
              mode={mode}
              onSubmit={handleAuth}
              onToggleMode={() => setMode(m => m === 'signin' ? 'signup' : 'signin')}
              signupsEnabled={signupsEnabled}
            />
            {!signupsEnabled && mode === 'signup' && (
              <p className="mt-4 rounded-xl bg-bg-secondary p-4 text-center text-sm text-text-muted">
                Signups are currently disabled. Please contact the administrator.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
