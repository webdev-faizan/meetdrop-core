import { Check } from 'lucide-react';
import type { GlassInputOption } from './GlassInput.types';
import styles from './GlassInput.module.css';

interface OptionRowProps {
  id: string;
  option: GlassInputOption;
  active: boolean;
  selected: boolean;
  multiple: boolean;
  onHover: () => void;
  onSelect: () => void;
}

export const OptionRow = ({
  id,
  option,
  active,
  selected,
  multiple,
  onHover,
  onSelect,
}: OptionRowProps) => {
  const classNames = [
    styles.option,
    active && styles.active,
    option.disabled && styles.optionDisabled,
    option.destructive && styles.destructive,
  ]
    .filter(Boolean)
    .join(' ');

  const markClassNames = [
    styles.mark,
    multiple && styles.markBox,
    multiple && selected && styles.markBoxSelected,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      id={id}
      role="option"
      aria-selected={selected}
      aria-disabled={option.disabled || undefined}
      className={classNames}
      onMouseMove={onHover}
      onClick={onSelect}
    >
      <span className={markClassNames} aria-hidden>
        {selected && <Check size={multiple ? 14 : 18} />}
      </span>
      {option.startIcon && (
        <span className={styles.icon}>{option.startIcon}</span>
      )}
      <span className={styles.optionText}>
        <span>{option.label}</span>
        {option.description && (
          <span className={styles.optionDescription}>{option.description}</span>
        )}
      </span>
      {option.endIcon && <span className={styles.icon}>{option.endIcon}</span>}
    </div>
  );
};
