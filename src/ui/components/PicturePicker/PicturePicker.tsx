import { useId, type ReactNode } from 'react';
import { useControllableValue } from '../GlassInput/useControllableValue';
import { SelectMark } from '../SelectMark';
import { Avatar } from './Avatar';
import { ALL_PICTURES, PICTURES, type AvatarPicture } from './pictures';
import styles from './PicturePicker.module.css';

export interface PicturePickerProps {
  name: string;
  label?: ReactNode;
  pictures?: AvatarPicture[];
  value?: AvatarPicture;
  defaultValue?: AvatarPicture;
  onValueChange?: (picture: AvatarPicture) => void;
  size?: number;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}

export const PicturePicker = ({
  name,
  label,
  pictures = ALL_PICTURES,
  value: valueProp,
  defaultValue = 'initials-green',
  onValueChange,
  size = 58,
  disabled = false,
  className,
  'aria-label': ariaLabel = 'Profile picture',
}: PicturePickerProps) => {
  const id = useId();
  const [value, setValue] = useControllableValue<AvatarPicture>(
    valueProp,
    defaultValue,
  );

  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')}>
      {label && (
        <span id={`${id}-label`} className={styles.label}>
          {label}
        </span>
      )}
      <div
        role="radiogroup"
        aria-label={label ? undefined : ariaLabel}
        aria-labelledby={label ? `${id}-label` : undefined}
        className={styles.grid}
        style={{
          gridTemplateColumns: `repeat(auto-fill, minmax(${size + 8}px, 1fr))`,
        }}
      >
        {pictures.map(picture => (
          <label key={picture} className={styles.choice}>
            <input
              type="radio"
              name={id}
              value={picture}
              checked={picture === value}
              disabled={disabled}
              aria-label={PICTURES[picture].label}
              className={styles.input}
              onChange={() => {
                setValue(picture);
                onValueChange?.(picture);
              }}
            />
            <Avatar name={name} picture={picture} size={size} decorative />
            {picture === value && (
              <SelectMark selected size="small" className={styles.mark} />
            )}
          </label>
        ))}
      </div>
    </div>
  );
};
