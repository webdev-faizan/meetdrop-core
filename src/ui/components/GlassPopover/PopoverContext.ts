import { createContext } from 'react';

interface PopoverContextValue {
  close: () => void;
}

export const PopoverContext = createContext<PopoverContextValue | null>(null);
