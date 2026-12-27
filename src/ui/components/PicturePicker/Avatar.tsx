import type { CSSProperties } from 'react';
import { getInitials, PICTURES, type AvatarPicture } from './pictures';
import styles from './PicturePicker.module.css';

export interface AvatarProps {
  name: string;
  picture?: AvatarPicture;
  src?: string;
  size?: number;
  decorative?: boolean;
  className?: string;
}

export const Avatar = ({
  name,
  picture = 'initials-green',
  src,
  size = 58,
  decorative = false,
  className,
}: AvatarProps) => {
  const details = PICTURES[picture];
  const image = src ?? ('image' in details ? details.image : undefined);
  const colors =
    !image && 'background' in details
      ? { backgroundColor: details.background, color: details.color }
      : undefined;

  return (
    <span
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      className={[styles.avatar, className].filter(Boolean).join(' ')}
      style={{ '--avatar-size': `${size}px`, ...colors } as CSSProperties}
    >
      {image ? <img src={image} alt="" draggable={false} /> : getInitials(name)}
    </span>
  );
};
