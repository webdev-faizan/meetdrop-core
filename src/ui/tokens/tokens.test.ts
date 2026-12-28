import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { cssVar, tokens } from './tokens';

const folder = join(process.cwd(), 'src/ui/tokens');

const cssNames = () => {
  const names = new Set<string>();
  for (const file of readdirSync(folder).filter(f => f.endsWith('.css'))) {
    for (const match of readFileSync(join(folder, file), 'utf8').matchAll(/^\s*--([a-z0-9-]+)\s*:/gm)) {
      names.add(match[1]);
    }
  }
  return names;
};

const tsNames = () =>
  new Set(
    Object.values(tokens).flatMap(group =>
      Object.values(group).map(value => value.slice('var(--'.length, -1)),
    ),
  );

describe('tokens', () => {
  it('lists every CSS variable defined in the token files', () => {
    const missing = [...cssNames()].filter(name => !tsNames().has(name));
    expect(missing).toEqual([]);
  });

  it('only lists CSS variables that exist', () => {
    const unknown = [...tsNames()].filter(name => !cssNames().has(name));
    expect(unknown).toEqual([]);
  });

  it('builds var() references', () => {
    expect(tokens.color.brandDefault).toBe('var(--brand-default)');
    expect(tokens.space[16]).toBe('var(--space-16)');
    expect(cssVar('radius-full')).toBe('var(--radius-full)');
    expect(cssVar('bg-page', '#fff')).toBe('var(--bg-page, #fff)');
  });
});
