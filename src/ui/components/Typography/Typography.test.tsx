import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Typography } from './Typography';

describe('Typography', () => {
  afterEach(cleanup);

  it('picks the right element and lets you change it', () => {
    render(
      <>
        <Typography variant="titleLarge">Settings</Typography>
        <Typography as="label" htmlFor="name" color="error">
          Name
        </Typography>
      </>,
    );
    expect(
      screen.getByRole('heading', { level: 1, name: 'Settings' }),
    ).toBeTruthy();
    expect(screen.getByText('Name').getAttribute('for')).toBe('name');
  });
});
