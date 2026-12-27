import { Check } from 'lucide-react';
import styles from './SelectMark.module.css';

export interface SelectMarkProps {
  selected?: boolean;
  size?: 'medium' | 'small';
  className?: string;
}

export const SelectMark = ({
  selected = false,
  size = 'medium',
  className,
}: SelectMarkProps) => (
  <span
    aria-hidden
    className={[
      styles.mark,
      styles[size],
      selected && styles.selected,
      className,
    ]
      .filter(Boolean)
      .join(' ')}
  >
    {selected && <Check strokeWidth={3} />}
  </span>
);
