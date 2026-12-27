import { Children, useId, type ReactNode } from 'react';
import styles from './GroupedList.module.css';

export interface GroupedListProps {
  children: ReactNode;
  label?: ReactNode;
  footer?: ReactNode;
  className?: string;
  'aria-label'?: string;
}

export const GroupedList = ({
  children,
  label,
  footer,
  className,
  'aria-label': ariaLabel,
}: GroupedListProps) => {
  const id = useId();

  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')}>
      {label && (
        <span id={`${id}-label`} className={styles.label}>
          {label}
        </span>
      )}
      <ul
        role="list"
        aria-label={ariaLabel}
        aria-labelledby={label && !ariaLabel ? `${id}-label` : undefined}
        className={styles.list}
      >
        {Children.toArray(children).map((child, index) => (
          <li key={index} className={styles.item}>
            {child}
          </li>
        ))}
      </ul>
      {footer && <span className={styles.footer}>{footer}</span>}
    </div>
  );
};
