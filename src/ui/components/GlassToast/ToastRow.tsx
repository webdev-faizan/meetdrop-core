import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { GlassToast } from './GlassToast';
import type { ToastItem } from './GlassToast.types';
import { toast } from './toastStore';
import styles from './GlassToast.module.css';

const SWIPE_START = 8;
const SWIPE_DISTANCE = 80;

const getDuration = ({ duration, tone, action }: ToastItem) => {
  if (duration !== undefined) return duration;
  if (tone === 'loading') return Infinity;
  return action ? 8000 : 5000;
};

export const ToastRow = ({ item }: { item: ToastItem }) => {
  const { id, revision, closing } = item;
  const duration = getDuration(item);
  const [isPaused, setIsPaused] = useState(false);
  const [offset, setOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startRef = useRef<{ x: number; pointerId: number } | null>(null);
  const remainingRef = useRef(duration);

  useEffect(() => {
    remainingRef.current = duration;
  }, [duration, revision]);

  useEffect(() => {
    if (closing || isPaused || !Number.isFinite(duration)) return;

    let startedAt = Date.now();
    let timer: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      startedAt = Date.now();
      timer = setTimeout(() => toast.dismiss(id), remainingRef.current);
    };

    const stop = () => {
      if (timer === undefined) return;
      clearTimeout(timer);
      timer = undefined;
      remainingRef.current = Math.max(
        remainingRef.current - (Date.now() - startedAt),
        1000,
      );
    };

    const handleVisibility = () => {
      if (document.hidden) stop();
      else if (timer === undefined) start();
    };

    if (!document.hidden) start();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [id, duration, revision, closing, isPaused]);

  const handlePointerDown = (event: ReactPointerEvent) => {
    if (event.button !== 0 || closing) return;
    startRef.current = { x: event.clientX, pointerId: event.pointerId };
  };

  const handlePointerMove = (event: ReactPointerEvent) => {
    const start = startRef.current;
    if (!start || start.pointerId !== event.pointerId) return;

    const distance = event.clientX - start.x;
    if (!isDragging && Math.abs(distance) < SWIPE_START) return;

    if (!isDragging) {
      event.currentTarget.setPointerCapture?.(event.pointerId);
      setIsDragging(true);
    }
    setOffset(distance);
  };

  const handlePointerEnd = () => {
    if (!startRef.current) return;
    startRef.current = null;
    setIsDragging(false);

    if (Math.abs(offset) < SWIPE_DISTANCE) {
      setOffset(0);
      return;
    }
    setOffset(Math.sign(offset) * 480);
    toast.dismiss(id);
  };

  return (
    <div
      role={item.tone === 'error' ? 'alert' : 'status'}
      aria-atomic
      data-closing={closing || undefined}
      data-dragging={isDragging || undefined}
      className={styles.row}
      style={
        offset
          ? {
              transform: `translateX(${offset}px)`,
              opacity: Math.max(1 - Math.abs(offset) / 240, 0),
            }
          : undefined
      }
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
    >
      <GlassToast
        key={revision}
        tone={item.tone}
        title={item.title}
        message={item.message}
        icon={item.icon}
        action={item.action}
        progress={item.progress}
        closable={item.closable}
        closeLabel={item.closeLabel}
        onClose={() => toast.dismiss(id)}
      />
    </div>
  );
};
