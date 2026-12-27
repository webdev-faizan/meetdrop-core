import { createRef } from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Wallpaper } from './Wallpaper';

describe('Wallpaper', () => {
  afterEach(cleanup);

  it('shows its content and passes props through', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Wallpaper ref={ref} variant="soft" className="extra" data-theme="dark">
        Home
      </Wallpaper>,
    );
    const element = screen.getByText('Home');
    expect(ref.current).toBe(element);
    expect(element.classList.contains('extra')).toBe(true);
    expect(element.dataset.theme).toBe('dark');
  });
});
