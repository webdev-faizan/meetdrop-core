import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { GlassAlert } from './GlassAlert';
import type { ConfirmOptions } from './GlassDialog.types';

type Confirm = (options: ConfirmOptions) => Promise<boolean>;

interface ConfirmProviderProps {
  children: ReactNode;
  defaultOptions?: Partial<ConfirmOptions>;
}

const ConfirmContext = createContext<Confirm | null>(null);

export const ConfirmProvider = ({
  children,
  defaultOptions,
}: ConfirmProviderProps) => {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<ConfirmOptions>({ title: '' });
  const resolveRef = useRef<((result: boolean) => void) | null>(null);

  const settle = useCallback((result: boolean) => {
    resolveRef.current?.(result);
    resolveRef.current = null;
  }, []);

  useEffect(() => () => settle(false), [settle]);

  const confirm = useCallback<Confirm>(
    next => {
      settle(false);
      return new Promise(resolve => {
        resolveRef.current = resolve;
        setOptions(next);
        setOpen(true);
      });
    },
    [settle],
  );

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <GlassAlert
        {...defaultOptions}
        {...options}
        open={open}
        onOpenChange={(next, reason) => {
          setOpen(next);
          settle(reason === 'confirm');
        }}
      />
    </ConfirmContext.Provider>
  );
};

export const useConfirm = () => {
  const confirm = useContext(ConfirmContext);
  if (!confirm) {
    throw new Error('useConfirm must be used inside <ConfirmProvider>');
  }
  return confirm;
};
