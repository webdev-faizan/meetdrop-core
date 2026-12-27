import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlassSidebar } from '../GlassSidebar';
import { GlassTabBar } from '../GlassTabBar';
import type { NavigationItem } from './navigation.types';

const items: NavigationItem[] = [
  { value: 'home', label: 'Home', href: '/', icon: <svg /> },
  { value: 'calls', label: 'Calls', href: '/calls', icon: <svg />, badge: 2 },
  {
    value: 'nearby',
    label: 'Nearby',
    href: '/nearby',
    icon: <svg />,
    phone: 'separate',
  },
  {
    value: 'groups',
    label: 'Groups',
    href: '/groups',
    icon: <svg />,
    phone: 'hidden',
  },
];

describe('navigation', () => {
  afterEach(cleanup);

  it('names every icon and marks the current page', () => {
    render(<GlassSidebar items={items} value="home" />);
    expect(
      screen.getByRole('link', { name: 'Home' }).getAttribute('aria-current'),
    ).toBe('page');
    expect(screen.getByRole('link', { name: 'Calls, 2' })).toBeTruthy();
  });

  it('lets the router handle plain clicks only', () => {
    const onNavigate = vi.fn();
    render(<GlassSidebar items={items} onNavigate={onNavigate} />);
    const link = screen.getByRole('link', { name: 'Nearby' });
    expect(fireEvent.click(link)).toBe(false);
    expect(onNavigate).toHaveBeenCalledExactlyOnceWith('/nearby', items[2]);
    link.addEventListener('click', event => event.preventDefault());
    fireEvent.click(link, { ctrlKey: true });
    expect(onNavigate).toHaveBeenCalledTimes(1);
  });

  it('hides extra items on phones', () => {
    render(<GlassTabBar items={items} value="home" />);
    expect(screen.queryByText('Groups')).toBeNull();
    expect(screen.queryByText('Nearby')).not.toBeNull();
  });
});
