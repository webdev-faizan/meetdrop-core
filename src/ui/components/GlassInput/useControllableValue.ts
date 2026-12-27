import { useState } from 'react';

export function useControllableValue<T>(controlled: T | undefined, initial: T) {
  const [inner, setInner] = useState(initial);
  const isControlled = controlled !== undefined;

  const setValue = (next: T) => {
    if (!isControlled) setInner(next);
  };

  return [isControlled ? controlled : inner, setValue] as const;
}
