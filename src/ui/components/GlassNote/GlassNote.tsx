import type { HTMLAttributes, ReactNode } from 'react';
import { CircleCheck, CircleX, Info, TriangleAlert } from 'lucide-react';
import styles from './GlassNote.module.css';

export type GlassNoteTone = 'warning' | 'error' | 'success' | 'info';

export interface GlassNoteProps extends HTMLAttributes<HTMLDivElement> {
  tone?: GlassNoteTone;
  heading?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
}

const ICONS: Record<GlassNoteTone, ReactNode> = {
  warning: <TriangleAlert size={20} />,
  error: <CircleX size={20} />,
  success: <CircleCheck size={20} />,
  info: <Info size={20} />,
};

export const GlassNote = ({
  tone = 'warning',
  heading,
  icon = ICONS[tone],
  action,
  className,
  children,
  ...rest
}: GlassNoteProps) => (
  <div
    role={tone === 'error' ? 'alert' : 'note'}
    {...rest}
    className={[styles.note, styles[tone], className].filter(Boolean).join(' ')}
  >
    {icon && (
      <span className={styles.icon} aria-hidden>
        {icon}
      </span>
    )}
    <div className={styles.text}>
      {heading && <strong className={styles.heading}>{heading}</strong>}
      {children}
    </div>
    {action && <div className={styles.action}>{action}</div>}
  </div>
);
