import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type DragEvent as ReactDragEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { Send, Users } from 'lucide-react';
import {
  checkFiles,
  readDroppedFiles,
  type RejectedFile,
} from '../DropArea/fileRules';
import { describeFiles } from './fileDetails';
import { EVERYONE, ThrowContext, type PickUpDetails } from './ThrowContext';
import { ThrownFile } from './ThrownFile';
import styles from './ThrownFile.module.css';

export interface ThrowFileAreaProps {
  children: ReactNode;
  onThrow: (files: File[], personId: string) => void;
  onThrowToAll?: (files: File[]) => void;
  onReject?: (files: RejectedFile[]) => void;
  onHoldChange?: (isHolding: boolean) => void;
  accept?: string;
  maxSize?: number;
  multiple?: boolean;
  className?: string;
  style?: CSSProperties;
}

type Held =
  | { source: 'desktop' }
  | (PickUpDetails & { files: File[]; isLeaving?: boolean });

const NEXT_KEYS = ['ArrowRight', 'ArrowDown', 'Tab'];
const PREVIOUS_KEYS = ['ArrowLeft', 'ArrowUp'];
const LEAVE_DELAY = 100;
const QUIET_DELAY = 1000;
const AIM_DISTANCE = 48;
const EDGE = 8;

const hasFiles = (transfer: DataTransfer | null) =>
  Boolean(transfer && Array.from(transfer.types).includes('Files'));

const isCalmMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

export const ThrowFileArea = ({
  children,
  onThrow,
  onThrowToAll,
  onReject,
  onHoldChange,
  accept,
  maxSize,
  multiple = true,
  className,
  style,
}: ThrowFileAreaProps) => {
  const areaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const aimedRef = useRef<string | null>(null);
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [held, setHeld] = useState<Held | null>(null);
  const [aimed, setAimed] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const canSendToAll = Boolean(onThrowToAll);
  const isHolding = held !== null && !('isLeaving' in held && held.isLeaving);
  const details = held && held.source !== 'desktop' ? held : null;

  const aim = useCallback((id: string | null) => {
    if (aimedRef.current === id) return;
    aimedRef.current = id;
    setAimed(id);
  }, []);

  const getTargets = () =>
    Array.from(
      areaRef.current?.querySelectorAll<HTMLElement>('[data-throw-id]') ?? [],
    );

  const findTarget = (element: Element | null) => {
    const target = element?.closest<HTMLElement>('[data-throw-id]');
    return target && areaRef.current?.contains(target)
      ? (target.dataset.throwId ?? null)
      : null;
  };

  const moveCard = (source: PickUpDetails['source'], x: number, y: number) => {
    const card = cardRef.current;
    if (!card) return;
    const { offsetWidth: width, offsetHeight: height } = card;
    const left = source === 'mouse' ? x - width * 0.8 : x - width / 2;
    const top = source === 'mouse' ? y - height * 0.8 : y - height - 20;
    const clamp = (value: number, limit: number) =>
      Math.max(EDGE, Math.min(value, limit - EDGE));
    card.style.translate = `${clamp(left, window.innerWidth - width)}px ${clamp(top, window.innerHeight - height)}px`;
  };

  const send = (
    files: File[],
    personId: string,
    folders: RejectedFile[] = [],
  ) => {
    const { accepted, rejected } = checkFiles(files, {
      accept,
      maxSize,
      multiple,
    });
    const problems = [...folders, ...rejected];
    if (accepted.length) {
      if (personId === EVERYONE) onThrowToAll?.(accepted);
      else onThrow(accepted, personId);
    }
    if (problems.length) onReject?.(problems);
  };

  const release = (item: PickUpDetails & { files: File[] }) => {
    const personId = aimedRef.current;
    const landing = personId
      ? getTargets().find(target => target.dataset.throwId === personId)
      : item.element;
    const card = cardRef.current;

    aim(null);
    setMessage(personId ? '' : 'Cancelled');
    if (personId) send(item.files, personId);
    if (item.source === 'keyboard') returnFocusRef.current = item.element;

    if (!card?.animate || !landing?.isConnected || isCalmMotion()) {
      setHeld(null);
      return;
    }

    const leaving = { ...item, isLeaving: true };
    const box = landing.getBoundingClientRect();
    const x = box.left + (box.width - card.offsetWidth) / 2;
    const y = box.top + (box.height - card.offsetHeight) / 2;
    setHeld(leaving);
    card
      .animate(
        {
          translate: `${x}px ${y}px`,
          scale: personId ? '0.3' : '0.8',
          opacity: '0',
        },
        { duration: 220, easing: 'cubic-bezier(0.3, 0, 0.2, 1)' },
      )
      .finished.catch(() => undefined)
      .then(() => setHeld(current => (current === leaving ? null : current)));
  };

  const pickUp = useCallback((item: PickUpDetails) => {
    setHeld(current =>
      current && !('isLeaving' in current && current.isLeaving)
        ? current
        : { ...item, files: [item.file] },
    );
    setMessage(
      item.source === 'keyboard'
        ? `${item.file.name} picked up. Use the arrow keys to choose a person, Enter to send, Escape to cancel.`
        : '',
    );
  }, []);

  const actionsRef = useRef({ release, findTarget, getTargets, moveCard });
  const onHoldChangeRef = useRef(onHoldChange);

  useLayoutEffect(() => {
    actionsRef.current = { release, findTarget, getTargets, moveCard };
    onHoldChangeRef.current = onHoldChange;
  });

  useEffect(() => {
    const element = returnFocusRef.current;
    if (held || !element) return;
    returnFocusRef.current = null;
    const timer = setTimeout(() => {
      if (document.activeElement === document.body) {
        element.focus({ preventScroll: true });
      }
    }, 50);
    return () => clearTimeout(timer);
  }, [held]);

  const wasHoldingRef = useRef(false);
  useEffect(() => {
    if (wasHoldingRef.current === isHolding) return;
    wasHoldingRef.current = isHolding;
    onHoldChangeRef.current?.(isHolding);
  }, [isHolding]);

  useLayoutEffect(() => {
    const layer = layerRef.current;
    if (!details || details.isLeaving || !layer) return;
    if (typeof layer.showPopover === 'function') {
      layer.setAttribute('popover', 'manual');
      if (!layer.matches(':popover-open')) layer.showPopover();
    }
    actionsRef.current.moveCard(details.source, details.x, details.y);
  }, [details]);

  useEffect(() => {
    if (!details || details.isLeaving) return;
    const actions = () => actionsRef.current;
    const cancel = () => {
      aim(null);
      actions().release(details);
    };

    const handleMove = (event: PointerEvent) => {
      if (!event.isPrimary) return;
      actions().moveCard(details.source, event.clientX, event.clientY);
      const distance = Math.hypot(
        event.clientX - details.x,
        event.clientY - details.y,
      );
      if (distance < AIM_DISTANCE && aimedRef.current === null) return;
      aim(
        actions().findTarget(
          document.elementFromPoint(event.clientX, event.clientY),
        ),
      );
    };

    const handleUp = (event: PointerEvent) => {
      if (event.isPrimary) actions().release(details);
    };

    const choose = (step: number) => {
      const targets = actions().getTargets();
      if (!targets.length) return;
      const index = targets.findIndex(
        target => target.dataset.throwId === aimedRef.current,
      );
      const next =
        index < 0 && step < 0
          ? targets.length - 1
          : (index + step + targets.length) % targets.length;
      const target = targets[next]!;
      const box = target.getBoundingClientRect();
      actions().moveCard(
        'keyboard',
        box.left + box.width / 2,
        box.top + box.height / 2 + 40,
      );
      aim(target.dataset.throwId ?? null);
      setMessage(target.dataset.throwName ?? '');
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        cancel();
        return;
      }
      if (details.source !== 'keyboard') return;
      const isNext = NEXT_KEYS.includes(event.key) && !event.shiftKey;
      const isPrevious =
        PREVIOUS_KEYS.includes(event.key) ||
        (event.key === 'Tab' && event.shiftKey);
      if (isNext || isPrevious) choose(isNext ? 1 : -1);
      else if (event.key === 'Enter') {
        if (!event.repeat && aimedRef.current) actions().release(details);
      } else if (event.key !== ' ') return;
      event.preventDefault();
      event.stopPropagation();
    };

    window.addEventListener('keydown', handleKey, true);
    window.addEventListener('blur', cancel);
    if (details.source !== 'keyboard') {
      window.addEventListener('pointermove', handleMove);
      window.addEventListener('pointerup', handleUp);
      window.addEventListener('pointercancel', cancel);
    }

    return () => {
      window.removeEventListener('keydown', handleKey, true);
      window.removeEventListener('blur', cancel);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', cancel);
    };
  }, [details, aim]);

  useEffect(() => {
    const keepPageOpen = (event: DragEvent) => {
      if (event.defaultPrevented || !hasFiles(event.dataTransfer)) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'none';
    };
    window.addEventListener('dragover', keepPageOpen);
    window.addEventListener('drop', keepPageOpen);

    return () => {
      window.removeEventListener('dragover', keepPageOpen);
      window.removeEventListener('drop', keepPageOpen);
      clearTimeout(leaveTimerRef.current);
    };
  }, []);

  const endDesktopDragAfter = (delay: number) => {
    clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = setTimeout(() => {
      setHeld(current => (current?.source === 'desktop' ? null : current));
      aim(null);
    }, delay);
  };

  const handleDragOver = (event: ReactDragEvent) => {
    if (event.defaultPrevented || !hasFiles(event.dataTransfer)) return;
    event.preventDefault();
    endDesktopDragAfter(QUIET_DELAY);
    const personId = findTarget(event.target as Element);
    event.dataTransfer.dropEffect = personId ? 'copy' : 'none';
    setHeld(current => current ?? { source: 'desktop' });
    aim(personId);
  };

  const handleDrop = (event: ReactDragEvent) => {
    if (event.defaultPrevented || !hasFiles(event.dataTransfer)) return;
    event.preventDefault();
    clearTimeout(leaveTimerRef.current);
    const personId = findTarget(event.target as Element);
    const { files, folders } = readDroppedFiles(event.dataTransfer);
    setHeld(null);
    aim(null);
    if (personId) send(files, personId, folders);
  };

  const context = useMemo(
    () => ({ isHolding, aimed, pickUp }),
    [isHolding, aimed, pickUp],
  );

  return (
    <ThrowContext.Provider value={context}>
      <div
        ref={areaRef}
        className={[styles.area, className].filter(Boolean).join(' ')}
        style={style}
        onDragEnter={handleDragOver}
        onDragOver={handleDragOver}
        onDragLeave={() => endDesktopDragAfter(LEAVE_DELAY)}
        onDrop={handleDrop}
      >
        {children}
        {isHolding && (aimed === null || canSendToAll) && (
          <div
            data-throw-id={canSendToAll ? EVERYONE : undefined}
            data-throw-name={canSendToAll ? 'Everyone' : undefined}
            className={[
              styles.hint,
              canSendToAll && styles.hintActive,
              aimed === EVERYONE && styles.hintAimed,
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {aimed === EVERYONE ? <Send size={20} /> : <Users size={20} />}
            {aimed === EVERYONE
              ? 'Let go to send to everyone'
              : canSendToAll
                ? 'Drop on a person, or here to send to everyone'
                : 'Drop it on a person'}
          </div>
        )}
        <span role="status" className={styles.hidden}>
          {message}
        </span>
      </div>
      {details &&
        createPortal(
          <div ref={layerRef} className={styles.layer} aria-hidden>
            <ThrownFile
              ref={cardRef}
              {...describeFiles(details.files)}
              className={styles.held}
            />
          </div>,
          document.body,
        )}
    </ThrowContext.Provider>
  );
};
