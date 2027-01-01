'use client';

import React from 'react';
import { Toaster } from 'sonner';
import { ThemeProvider, useTheme } from '@/app/contexts/theme-context';
import { UserProvider } from '@/app/contexts/user-context';
import { WorkoutDataProvider } from '@/app/contexts/workout-data-context';

function ThemedToaster() {
  const { theme } = useTheme();
  
  return (
    <Toaster 
      position="top-right" 
      theme={theme}
      expand={false}
      richColors
      toastOptions={{
        style: {
          background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border-primary)',
          borderRadius: '12px',
          color: 'var(--color-text-primary)'
        }
      }}
    />
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <UserProvider>
        <WorkoutDataProvider>
          <ThemedToaster />
          {children}
        </WorkoutDataProvider>
      </UserProvider>
    </ThemeProvider>
  );
}
