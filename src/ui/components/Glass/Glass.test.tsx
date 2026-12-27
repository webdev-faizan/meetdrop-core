import { createRef } from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Glass } from './Glass';

describe('Glass', () => {
  afterEach(cleanup);

  it('uses the chosen element, radius and padding', () => {
    const ref = createRef<HTMLElement>();
    render(
      <Glass ref={ref} as="nav" radius="3xl" padding={24} aria-label="Main">
        Links
      </Glass>,
    );
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(ref.current).toBe(nav);
    expect(nav.style.borderRadius).toBe('var(--radius-3xl)');
    expect(nav.style.padding).toBe('var(--space-24)');
  });

  it('lets style and className win', () => {
    render(
      <Glass className="extra" style={{ padding: 10 }}>
        Card
      </Glass>,
    );
    const card = screen.getByText('Card');
    expect(card.classList.contains('extra')).toBe(true);
    expect(card.style.padding).toBe('10px');
  });
});
