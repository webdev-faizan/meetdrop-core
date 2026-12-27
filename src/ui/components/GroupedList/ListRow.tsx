import { useId, type MouseEventHandler, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import styles from './GroupedList.module.css';

export interface ListRowProps {
  title: ReactNode;
  description?: ReactNode;
  startIcon?: ReactNode;
  avatar?: ReactNode;
  end?: ReactNode;
  showChevron?: boolean;
  href?: string;
  target?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  labelFor?: string;
  selected?: boolean;
  destructive?: boolean;
  disabled?: boolean;
  className?: string;
}

export const ListRow = ({
  title,
  description,
  startIcon,
  avatar,
  end,
  showChevron,
  href,
  target,
  onClick,
  labelFor,
  selected = false,
  destructive = false,
  disabled = false,
  className,
}: ListRowProps) => {
  const id = useId();
  const isLink = href !== undefined && !disabled;
  const isInteractive = isLink || Boolean(onClick);
  const hasChevron = showChevron ?? (isInteractive && !end);
  const describedBy = description ? `${id}-description` : undefined;

  const getTitle = () => {
    if (isLink) {
      return (
        <a
          href={href}
          target={target}
          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
          aria-describedby={describedBy}
          aria-current={selected || undefined}
          className={styles.action}
          onClick={onClick}
        >
          {title}
        </a>
      );
    }
    if (onClick) {
      return (
        <button
          type="button"
          disabled={disabled}
          aria-describedby={describedBy}
          aria-current={selected || undefined}
          className={styles.action}
          onClick={onClick}
        >
          {title}
        </button>
      );
    }
    if (labelFor) {
      return (
        <label htmlFor={labelFor} className={styles.action}>
          {title}
        </label>
      );
    }
    return title;
  };

  return (
    <div
      className={[
        styles.row,
        Boolean(startIcon) && styles.withIcon,
        Boolean(avatar) && styles.withAvatar,
        (isInteractive || labelFor) && !disabled && styles.interactive,
        selected && styles.selected,
        destructive && styles.destructive,
        disabled && styles.disabled,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {avatar}
      {startIcon && (
        <span className={styles.icon} aria-hidden>
          {startIcon}
        </span>
      )}
      <div className={styles.text}>
        <span className={styles.title}>{getTitle()}</span>
        {description && (
          <span id={describedBy} className={styles.description}>
            {description}
          </span>
        )}
      </div>
      {end && <div className={styles.end}>{end}</div>}
      {hasChevron && (
        <ChevronRight size={18} className={styles.chevron} aria-hidden />
      )}
    </div>
  );
};
