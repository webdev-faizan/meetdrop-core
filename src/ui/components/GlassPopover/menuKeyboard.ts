const ITEM_SELECTOR = '[data-menu-item]:not([aria-disabled="true"])';

const getMenuItems = (panel: HTMLElement) =>
  Array.from(panel.querySelectorAll<HTMLElement>(ITEM_SELECTOR));

export const focusFirstMenuItem = (panel: HTMLElement) => {
  const items = getMenuItems(panel);
  const checked = items.find(
    item => item.getAttribute('aria-checked') === 'true',
  );
  const target = checked ?? items[0] ?? panel;
  target.focus({ preventScroll: true });
};

export const moveMenuFocus = (panel: HTMLElement, key: string) => {
  const items = getMenuItems(panel);
  if (!items.length) return false;

  const current = items.indexOf(document.activeElement as HTMLElement);
  let next: HTMLElement | undefined;

  if (key === 'ArrowDown') next = items[(current + 1) % items.length];
  else if (key === 'ArrowUp') {
    next = items[current <= 0 ? items.length - 1 : current - 1];
  } else if (key === 'Home') next = items[0];
  else if (key === 'End') next = items[items.length - 1];
  else if (key.length === 1 && key !== ' ') {
    const ordered = [
      ...items.slice(current + 1),
      ...items.slice(0, current + 1),
    ];
    next = ordered.find(item =>
      item.dataset.menuItem?.toLowerCase().startsWith(key.toLowerCase()),
    );
  }

  next?.focus();
  return Boolean(next);
};
