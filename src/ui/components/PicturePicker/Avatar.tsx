import type { CSSProperties } from 'react';
import { getInitials, PICTURES, type AvatarPicture } from './pictures';
import styles from './PicturePicker.module.css';

export type Presence = 'online' | 'offline';

export interface AvatarProps {
  name: string;
  picture?: AvatarPicture | 'soft';
  src?: string;
  size?: number;
  presence?: Presence;
  decorative?: boolean;
  className?: string;
}

export const Avatar = ({
  name,
  picture = 'initials-green',
  src,
  size = 58,
  presence,
  decorative = false,
  className,
}: AvatarProps) => {
  const details = picture === 'soft' ? undefined : PICTURES[picture];
  const image =
    src ?? (details && 'image' in details ? details.image : undefined);
  const colors =
    !image && details && 'background' in details
      ? { backgroundColor: details.background, color: details.color }
      : undefined;
  const label = presence ? `${name}, ${presence}` : name;

  return (
    <span
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      className={[styles.avatar, className].filter(Boolean).join(' ')}
      style={{ '--avatar-size': `${size}px` } as CSSProperties}
    >
      <span
        className={[styles.face, !image && !colors && styles.soft]
          .filter(Boolean)
          .join(' ')}
        style={colors}
      >
        {image ? (
          <img src={image} alt="" draggable={false} />
        ) : (
          getInitials(name)
        )}
      </span>
      {presence && (
        <span className={`${styles.presence} ${styles[presence]}`} />
      )}
    </span>
  );
};
