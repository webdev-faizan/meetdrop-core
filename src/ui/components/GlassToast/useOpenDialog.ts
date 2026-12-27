import { useCallback, useSyncExternalStore } from 'react';

const getOpenDialog = () =>
  Array.from(
    document.querySelectorAll<HTMLElement>('dialog[open]:not([data-closing])'),
  ).pop() ?? null;

export function useOpenDialog(enabled: boolean) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!enabled) return () => undefined;

      const observer = new MutationObserver(onChange);
      observer.observe(document.body, {
        subtree: true,
        childList: true,
        attributeFilter: ['open', 'data-closing'],
      });
      return () => observer.disconnect();
    },
    [enabled],
  );

  return useSyncExternalStore(subscribe, getOpenDialog, () => null);
}
