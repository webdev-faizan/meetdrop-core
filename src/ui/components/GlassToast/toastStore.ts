import type { ReactNode } from 'react';
import type { ToastItem, ToastOptions, ToastTone } from './GlassToast.types';

const CLOSE_TIME = 200;

let toasts: ToastItem[] = [];
let nextId = 0;
const listeners = new Set<() => void>();

const setToasts = (next: ToastItem[]) => {
  toasts = next;
  listeners.forEach(listener => listener());
};

export const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const getToasts = () => toasts;

const show = (
  tone: ToastTone,
  title: ReactNode,
  options: ToastOptions = {},
) => {
  const id = options.id ?? `toast-${(nextId += 1)}`;
  const current = toasts.find(item => item.id === id);
  const next: ToastItem = {
    ...options,
    id,
    tone,
    title,
    revision: (current?.revision ?? 0) + 1,
    closing: false,
  };

  setToasts(
    current
      ? toasts.map(item => (item.id === id ? next : item))
      : [...toasts, next],
  );
  return id;
};

const dismiss = (id?: string) => {
  const closing = toasts.filter(
    item => !item.closing && (id === undefined || item.id === id),
  );
  if (!closing.length) return;

  setToasts(
    toasts.map(item =>
      closing.includes(item) ? { ...item, closing: true } : item,
    ),
  );
  closing.forEach(item => item.onClose?.());

  setTimeout(() => {
    const revisions = new Map(closing.map(item => [item.id, item.revision]));
    setToasts(
      toasts.filter(
        item => !(item.closing && revisions.get(item.id) === item.revision),
      ),
    );
  }, CLOSE_TIME);
};

type ToastContent = ReactNode | (ToastOptions & { title: ReactNode });

const isOptions = (
  content: ToastContent,
): content is ToastOptions & { title: ReactNode } =>
  typeof content === 'object' && content !== null && 'title' in content;

const showContent = (tone: ToastTone, content: ToastContent, id: string) => {
  if (!isOptions(content)) return show(tone, content, { id });
  const { title, ...options } = content;
  return show(tone, title, { ...options, id });
};

interface PromiseContent<T> {
  loading: ToastContent;
  success: ToastContent | ((result: T) => ToastContent);
  error: ToastContent | ((error: unknown) => ToastContent);
}

const promise = async <T>(work: Promise<T>, content: PromiseContent<T>) => {
  const id = `toast-${(nextId += 1)}`;
  showContent('loading', content.loading, id);

  try {
    const result = await work;
    const { success } = content;
    showContent(
      'success',
      typeof success === 'function' ? success(result) : success,
      id,
    );
    return result;
  } catch (reason) {
    const { error } = content;
    showContent(
      'error',
      typeof error === 'function' ? error(reason) : error,
      id,
    );
    throw reason;
  }
};

const update = (
  id: string,
  changes: Partial<ToastOptions> & { title?: ReactNode; tone?: ToastTone },
) => {
  setToasts(
    toasts.map(item =>
      item.id === id && !item.closing
        ? {
            ...item,
            ...changes,
            id,
            revision: changes.tone ? item.revision + 1 : item.revision,
          }
        : item,
    ),
  );
};

const createToast =
  (tone: ToastTone) => (title: ReactNode, options?: ToastOptions) =>
    show(tone, title, options);

export const toast = {
  success: createToast('success'),
  error: createToast('error'),
  warning: createToast('warning'),
  info: createToast('info'),
  loading: createToast('loading'),
  promise,
  update,
  dismiss,
};
