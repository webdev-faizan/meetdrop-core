import { useContext } from 'react';
import { Check } from 'lucide-react';
import type { MenuItemProps } from './GlassPopover.types';
import { PopoverContext } from './PopoverContext';
import styles from './GlassPopover.module.css';

export const MenuItem = ({
  children,
  description,
  startIcon,
  endIcon,
  selected,
  disabled = false,
  destructive = false,
  keepOpen = false,
  href,
  target,
  onSelect,
  className,
}: MenuItemProps) => {
  const popover = useContext(PopoverContext);
  const isChoice = selected !== undefined;

  const sharedProps = {
    role: isChoice ? 'menuitemradio' : 'menuitem',
    tabIndex: -1,
    'aria-checked': selected,
    'aria-disabled': disabled || undefined,
    'data-menu-item': typeof children === 'string' ? children : '',
    className: [
      styles.item,
      destructive && styles.destructive,
      disabled && styles.disabled,
      className,
    ]
      .filter(Boolean)
      .join(' '),
    onClick: () => {
      if (disabled) return;
      onSelect?.();
      if (!keepOpen) popover?.close();
    },
  };

  const content = (
    <>
      {isChoice && (
        <span className={styles.check} aria-hidden>
          {selected && <Check size={18} />}
        </span>
      )}
      {startIcon && <span className={styles.icon}>{startIcon}</span>}
      <span className={styles.text}>
        <span>{children}</span>
        {description && (
          <span className={styles.description}>{description}</span>
        )}
      </span>
      {endIcon && <span className={styles.icon}>{endIcon}</span>}
    </>
  );

  if (href !== undefined) {
    return (
      <a
        {...sharedProps}
        href={disabled ? undefined : href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button {...sharedProps} type="button">
      {content}
    </button>
  );
};

export const MenuSeparator = () => (
  <div role="separator" className={styles.separator} />
);
