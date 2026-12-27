import type { CSSProperties } from 'react';
import styles from './ProgressBar.module.css';

export interface ProgressBarProps {
  label: string;
  value?: number;
  max?: number;
  tone?: 'brand' | 'warning' | 'error';
  valueText?: string;
  className?: string;
}

export const ProgressBar = ({
  label,
  value,
  max = 100,
  tone = 'brand',
  valueText,
  className,
}: ProgressBarProps) => {
  const isUnknown = value === undefined;
  const current = isUnknown ? 0 : Math.min(Math.max(value, 0), max);
  const progress = max > 0 ? current / max : 0;

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={isUnknown ? undefined : current}
      aria-valuetext={valueText}
      className={[
        styles.track,
        styles[tone],
        isUnknown && styles.unknown,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        className={styles.fill}
        style={{ '--progress': progress } as CSSProperties}
      />
    </div>
  );
};
