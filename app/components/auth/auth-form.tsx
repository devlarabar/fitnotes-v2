import React, { useState } from 'react';
import { Button, SpinnerInline } from '../ui';
import { FormInput } from '../ui/form-input';

interface Props {
  mode: 'signin' | 'signup';
  onSubmit: (email: string, password: string) => Promise<void>;
  onToggleMode: () => void;
  signupsEnabled?: boolean;
}

const COPY = {
  signin: {
    title: 'Welcome back',
    subtitle: 'Sign in to track your workouts',
    submit: 'Sign in',
    pending: 'Signing in...',
    toggle: "Don't have an account? Sign up",
  },
  signup: {
    title: 'Get started',
    subtitle: 'Create an account to start tracking',
    submit: 'Sign up',
    pending: 'Creating account...',
    toggle: 'Already have an account? Sign in',
  },
};

export function AuthForm({ mode, onSubmit, onToggleMode, signupsEnabled = true }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const copy = COPY[mode];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(email, password);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-text-primary">{copy.title}</h1>
        <p className="text-text-muted">{copy.subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="you@example.com"
        />

        <FormInput
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
        />

        <Button
          type="submit"
          size="lg"
          disabled={loading || (mode === 'signup' && !signupsEnabled)}
          className="w-full"
        >
          {loading && <SpinnerInline />}
          {loading ? copy.pending : copy.submit}
        </Button>
      </form>

      {signupsEnabled && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={onToggleMode}
            className="text-sm text-text-muted hover:text-accent-primary transition-colors cursor-pointer"
          >
            {copy.toggle}
          </button>
        </div>
      )}
    </div>
  );
}
