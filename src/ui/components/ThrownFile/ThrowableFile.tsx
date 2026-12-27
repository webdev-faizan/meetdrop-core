import {
  useEffect,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { useThrow } from './ThrowContext';
import { FileKindIcon } from './FileKindIcon';
import { formatFileSize } from './fileDetails';
import styles from './ThrownFile.module.css';

const MOVE_START = 6;
const HOLD_TIME = 260;

export interface ThrowableFileProps {
  file: File;
  children?: ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

interface Press {
  pointerId: number;
  x: number;
  y: number;
  timer?: ReturnType<typeof setTimeout>;
}

export const ThrowableFile = ({
  file,
  children,
  disabled = false,
  onClick,
  className,
}: ThrowableFileProps) => {
  const { pickUp } = useThrow('ThrowableFile');
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pressRef = useRef<Press | null>(null);
  const isPickedRef = useRef(false);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const keepPageStill = (event: TouchEvent) => {
      if (isPickedRef.current && event.cancelable) event.preventDefault();
    };
    button.addEventListener('touchmove', keepPageStill, { passive: false });

    return () => {
      button.removeEventListener('touchmove', keepPageStill);
      clearTimeout(pressRef.current?.timer);
    };
  }, []);

  const endPress = () => {
    clearTimeout(pressRef.current?.timer);
    pressRef.current = null;
  };

  const lift = (source: 'mouse' | 'touch', x: number, y: number) => {
    if (!buttonRef.current) return;
    endPress();
    isPickedRef.current = true;
    pickUp({ file, element: buttonRef.current, source, x, y });
  };

  const handlePointerDown = (event: ReactPointerEvent) => {
    isPickedRef.current = false;
    if (event.button !== 0 || !event.isPrimary) return;
    const { pointerId, clientX: x, clientY: y } = event;
    pressRef.current = { pointerId, x, y };
    event.currentTarget.setPointerCapture?.(pointerId);
    if (event.pointerType === 'mouse') return;
    pressRef.current.timer = setTimeout(() => lift('touch', x, y), HOLD_TIME);
  };

  const handlePointerMove = (event: ReactPointerEvent) => {
    const press = pressRef.current;
    if (!press || press.pointerId !== event.pointerId) return;
    const distance = Math.hypot(
      event.clientX - press.x,
      event.clientY - press.y,
    );
    if (distance < MOVE_START) return;
    if (event.pointerType === 'mouse') {
      lift('mouse', event.clientX, event.clientY);
    } else {
      endPress();
    }
  };

  const handleClick = (event: ReactMouseEvent) => {
    if (isPickedRef.current) {
      isPickedRef.current = false;
      return;
    }
    if (event.detail === 0 && buttonRef.current) {
      const box = buttonRef.current.getBoundingClientRect();
      pickUp({
        file,
        element: buttonRef.current,
        source: 'keyboard',
        x: box.left + box.width / 2,
        y: box.top + box.height / 2,
      });
      return;
    }
    onClick?.();
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      disabled={disabled}
      aria-roledescription="draggable file"
      className={[styles.source, className].filter(Boolean).join(' ')}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endPress}
      onPointerCancel={endPress}
      onContextMenu={event => {
        if (pressRef.current?.timer || isPickedRef.current) {
          event.preventDefault();
        }
      }}
      onDragStart={event => event.preventDefault()}
      onClick={handleClick}
    >
      {children ?? (
        <>
          <span className={styles.icon}>
            <FileKindIcon type={file.type} size={22} />
          </span>
          <span className={styles.text}>
            <span className={styles.name}>{file.name}</span>
            <span className={styles.size}>{formatFileSize(file.size)}</span>
          </span>
        </>
      )}
    </button>
  );
};
