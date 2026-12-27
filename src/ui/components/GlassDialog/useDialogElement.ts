import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';

const CLOSE_TIME = 200;

let lockCount = 0;
let restorePage: (() => void) | null = null;

const lockPage = () => {
  lockCount += 1;
  if (lockCount > 1) return;

  const { documentElement, body } = document;
  const scrollbar = window.innerWidth - documentElement.clientWidth;
  const previousOverflow = documentElement.style.overflow;
  const previousPadding = body.style.paddingRight;

  documentElement.style.overflow = 'hidden';
  if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

  restorePage = () => {
    documentElement.style.overflow = previousOverflow;
    body.style.paddingRight = previousPadding;
  };
};

const unlockPage = () => {
  lockCount -= 1;
  if (lockCount > 0) return;
  restorePage?.();
  restorePage = null;
};

export function useDialogElement(
  open: boolean,
  dialogRef: RefObject<HTMLDialogElement | null>,
  getInitialFocus: () => HTMLElement | null | undefined,
) {
  const [mounted, setMounted] = useState(open);
  const getInitialFocusRef = useRef(getInitialFocus);

  if (open && !mounted) setMounted(true);

  useLayoutEffect(() => {
    getInitialFocusRef.current = getInitialFocus;
  });

  useEffect(() => {
    if (open || !mounted) return;
    const timer = setTimeout(() => setMounted(false), CLOSE_TIME);
    return () => clearTimeout(timer);
  }, [open, mounted]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!mounted || !dialog) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const isSupported = typeof dialog.showModal === 'function';

    if (isSupported) dialog.showModal();
    else dialog.setAttribute('open', '');

    getInitialFocusRef.current()?.focus({ preventScroll: true });
    lockPage();

    return () => {
      unlockPage();
      if (isSupported) dialog.close();
      else dialog.removeAttribute('open');
      previousFocus?.focus({ preventScroll: true });
    };
  }, [mounted, dialogRef]);

  return mounted;
}
