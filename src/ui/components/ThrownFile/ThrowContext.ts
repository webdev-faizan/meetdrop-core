import { createContext, useContext } from 'react';

export interface PickUpDetails {
  file: File;
  element: HTMLElement;
  source: 'mouse' | 'touch' | 'keyboard';
  x: number;
  y: number;
}

export interface ThrowContextValue {
  isHolding: boolean;
  aimed: string | null;
  pickUp: (details: PickUpDetails) => void;
}

export const EVERYONE = '*';

export const ThrowContext = createContext<ThrowContextValue | null>(null);

export const useThrow = (component: string) => {
  const context = useContext(ThrowContext);
  if (!context) throw new Error(`${component} must be inside ThrowFileArea`);
  return context;
};
