import type { ReactNode } from 'react';

export interface NavigationItem {
  value: string;
  label: string;
  icon: ReactNode;
  href?: string;
  badge?: number | boolean;
  badgeLabel?: string;
  phone?: 'tab' | 'separate' | 'hidden';
}

export interface NavigationProps {
  items: NavigationItem[];
  value?: string;
  onNavigate?: (href: string, item: NavigationItem) => void;
  onSelect?: (item: NavigationItem) => void;
  label?: string;
  className?: string;
}
