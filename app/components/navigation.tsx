'use client';

import React from 'react';
import {
  Dumbbell,
  Calendar,
  TrendingUp,
  SlidersHorizontal,
  Sun,
  Code,
  BicepsFlexed
} from 'lucide-react';
import { cn } from '@/app/lib/utils';
import { TabType } from '../lib/tabs';
import { useTheme } from '@/app/contexts/theme-context';
import { useUser } from '@/app/contexts/user-context';

interface Props {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{
    size?: number;
    className?: string;
  }>;
}

const BASE_NAV_ITEMS: NavItem[] = [
  { id: 'workout', label: 'Workout', icon: Dumbbell },
  { id: 'history', label: 'Calendar', icon: Calendar },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
  { id: 'settings', label: 'Settings', icon: SlidersHorizontal },
];

const DEV_NAV_ITEM: NavItem = { id: 'dev', label: 'Dev', icon: Code };

const sidebarItemClassName = `flex items-center gap-3 px-4 py-3 rounded-xl
  text-lg font-medium transition-colors cursor-pointer`;

export function Sidebar({ activeTab, setActiveTab }: Props) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useUser();

  const navItems = user?.role === 'dev'
    ? [...BASE_NAV_ITEMS, DEV_NAV_ITEM]
    : BASE_NAV_ITEMS;

  return (
    <nav
      className={`
        hidden md:flex flex-col w-64 fixed left-0 top-0 bottom-0
        bg-bg-primary border-r border-border-primary px-3 py-6 z-40
      `}
    >
      <button
        type="button"
        onClick={() => setActiveTab('workout')}
        className="mb-8 flex items-center gap-3 px-3 cursor-pointer"
      >
        <span
          className={`
            flex h-10 w-10 items-center justify-center rounded-xl
            bg-accent-primary text-on-accent
          `}
        >
          <BicepsFlexed size={22} />
        </span>
        <span className="text-2xl font-bold text-text-primary">FitNotes</span>
      </button>

      <div className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            aria-current={activeTab === item.id ? 'page' : undefined}
            className={cn(sidebarItemClassName, {
              'bg-accent-soft text-accent-primary': activeTab === item.id,
              'text-text-muted hover:bg-bg-secondary hover:text-text-primary':
                activeTab !== item.id,
            })}
          >
            <item.icon size={20} />
            {item.label}
          </button>
        ))}
      </div>

      <button
        onClick={toggleTheme}
        className={cn(
          sidebarItemClassName,
          'text-text-muted hover:bg-bg-secondary hover:text-text-primary'
        )}
      >
        <Sun size={20} />
        {theme === 'dark' ? 'Light mode' : 'Dark mode'}
      </button>
    </nav>
  );
}

export function MobileNav({ activeTab, setActiveTab }: Props) {
  const { user } = useUser();

  const navItems = user?.role === 'dev'
    ? [...BASE_NAV_ITEMS, DEV_NAV_ITEM]
    : BASE_NAV_ITEMS;

  return (
    <nav
      className={`
        fixed bottom-0 left-0 right-0 bg-bg-primary border-t border-border-primary
        flex justify-around items-center px-2 py-2
        md:hidden z-40
      `}
    >
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          aria-current={activeTab === item.id ? 'page' : undefined}
          className={cn(
            `flex flex-1 flex-col items-center gap-1 py-1.5 text-xs font-medium
            transition-colors cursor-pointer touch-manipulation select-none`,
            {
              'text-accent-primary': activeTab === item.id,
              'text-text-muted': activeTab !== item.id,
            }
          )}
        >
          <item.icon size={22} />
          {item.label}
        </button>
      ))}
    </nav>
  );
}
