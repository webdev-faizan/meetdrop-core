import { createRef, useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlassInput } from './GlassInput';
import type { GlassInputOption } from './GlassInput.types';

const options: GlassInputOption[] = [
  { value: 'auto', label: 'Auto' },
  { value: 'tiled', label: 'Tiled', disabled: true },
  { value: 'sidebar', label: 'Sidebar' },
  { value: 'spotlight', label: 'Spotlight' },
];

const combobox = () => screen.getByRole('combobox');
const option = (name: string) =>
  screen.getByRole('option', { name, hidden: true });
const press = (key: string) => fireEvent.keyDown(combobox(), { key });
const activeText = () => {
  const id = combobox().getAttribute('aria-activedescendant');
  return id ? document.getElementById(id)?.textContent : null;
};

afterEach(cleanup);

describe('GlassInput text', () => {
  it('links the label, sends the value and shows the count', () => {
    const onValueChange = vi.fn();
    render(
      <GlassInput
        label="Name"
        maxLength={20}
        showCount
        onValueChange={onValueChange}
      />,
    );
    fireEvent.change(screen.getByLabelText('Name'), {
      target: { value: 'Faizan' },
    });
    expect(onValueChange).toHaveBeenCalledWith('Faizan');
    expect(screen.getByText('6/20')).toBeTruthy();
  });

  it('connects the error message to the field', () => {
    render(<GlassInput label="Email" error="Enter a valid email" />);
    const input = screen.getByLabelText('Email');
    const messageId = input.getAttribute('aria-describedby') ?? '';
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(messageId)?.textContent).toBe(
      'Enter a valid email',
    );
  });

  it('clears and keeps the focus', () => {
    render(<GlassInput label="Name" defaultValue="Faizan" clearable />);
    const input = screen.getByLabelText<HTMLInputElement>('Name');
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(input.value).toBe('');
    expect(document.activeElement).toBe(input);
  });

  it('renders a textarea and passes the ref', () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(<GlassInput ref={ref} variant="textarea" label="Note" rows={4} />);
    expect(screen.getByLabelText('Note').tagName).toBe('TEXTAREA');
    expect(ref.current?.rows).toBe(4);
  });
});

describe('GlassInput select', () => {
  it('picks an option and closes', () => {
    const onValueChange = vi.fn();
    render(
      <GlassInput
        variant="select"
        label="Layout"
        options={options}
        onValueChange={onValueChange}
      />,
    );
    fireEvent.click(combobox());
    fireEvent.click(option('Sidebar'));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(
      'sidebar',
      options[2],
    );
    expect(combobox().textContent).toBe('Sidebar');
    expect(combobox().getAttribute('aria-expanded')).toBe('false');
  });

  it('works with the keyboard and skips disabled options', () => {
    render(<GlassInput variant="select" label="Layout" options={options} />);
    press('ArrowDown');
    expect(activeText()).toBe('Auto');
    press('ArrowDown');
    expect(activeText()).toBe('Sidebar');
    press('Enter');
    expect(combobox().textContent).toBe('Sidebar');
  });

  it('jumps to an option by typing its first letters', () => {
    render(<GlassInput variant="select" label="Layout" options={options} />);
    press('s');
    expect(activeText()).toBe('Sidebar');
    press('p');
    expect(activeText()).toBe('Spotlight');
  });

  it('leaves browser shortcuts alone', () => {
    render(<GlassInput variant="select" label="Layout" options={options} />);
    expect(fireEvent.keyDown(combobox(), { key: 'r', ctrlKey: true })).toBe(
      true,
    );
    expect(fireEvent.keyDown(combobox(), { key: 'F5' })).toBe(true);
    expect(combobox().getAttribute('aria-expanded')).toBe('false');
  });

  it('keeps the list open and always sends an array when multiple', () => {
    const onValueChange = vi.fn();
    render(
      <GlassInput
        variant="select"
        multiple
        name="layout"
        label="Layout"
        options={options}
        onValueChange={onValueChange}
      />,
    );
    fireEvent.click(combobox());
    fireEvent.click(option('Auto'));
    fireEvent.click(option('Sidebar'));
    fireEvent.click(option('Auto'));
    expect(onValueChange.mock.calls.map(call => call[0])).toEqual([
      ['auto'],
      ['auto', 'sidebar'],
      ['sidebar'],
    ]);
    expect(combobox().getAttribute('aria-expanded')).toBe('true');
    expect(document.querySelectorAll('input[name="layout"]')).toHaveLength(1);
  });

  it('closes when the user tabs away', () => {
    render(<GlassInput variant="select" label="Layout" options={options} />);
    press('ArrowDown');
    press('Tab');
    expect(combobox().getAttribute('aria-expanded')).toBe('false');
  });

  it('does not open when disabled or read only', () => {
    render(
      <GlassInput variant="select" label="Layout" options={options} readOnly />,
    );
    fireEvent.click(combobox());
    press('ArrowDown');
    expect(combobox().getAttribute('aria-expanded')).toBe('false');
  });
});

describe('GlassInput autocomplete', () => {
  it('filters while typing and picks the first match with Enter', () => {
    const onSearch = vi.fn();
    render(
      <GlassInput
        variant="autocomplete"
        label="Layout"
        options={options}
        onSearch={onSearch}
      />,
    );
    fireEvent.change(combobox(), { target: { value: 'spot' } });
    expect(screen.getAllByRole('option', { hidden: true })).toHaveLength(1);
    expect(onSearch).toHaveBeenCalledWith('spot');
    press('Enter');
    expect((combobox() as HTMLInputElement).value).toBe('Spotlight');
  });

  it('shows the empty text and restores the value on Escape', () => {
    render(
      <GlassInput
        variant="autocomplete"
        label="Layout"
        options={options}
        defaultValue="auto"
        emptyText="Nothing found"
      />,
    );
    fireEvent.click(combobox());
    fireEvent.change(combobox(), { target: { value: 'zzz' } });
    expect(screen.getByText('Nothing found')).toBeTruthy();
    press('Escape');
    expect((combobox() as HTMLInputElement).value).toBe('Auto');
  });

  it('keeps the picked label when the options change', () => {
    const People = () => {
      const [items, setItems] = useState([{ value: '1', label: 'Sara Khan' }]);
      return (
        <GlassInput
          variant="autocomplete"
          label="Person"
          options={items}
          filterOptions={false}
          onValueChange={() => setItems([])}
        />
      );
    };
    render(<People />);
    fireEvent.click(combobox());
    fireEvent.click(option('Sara Khan'));
    expect((combobox() as HTMLInputElement).value).toBe('Sara Khan');
  });
});
