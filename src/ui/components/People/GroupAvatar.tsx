import type { CSSProperties } from 'react';
import { getInitials } from '../PicturePicker/pictures';
import styles from './People.module.css';

export interface GroupAvatarProps {
  name: string;
  members?: string[];
  src?: string;
  size?: number;
  decorative?: boolean;
  className?: string;
}

const getGroupInitials = (name: string) => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return words.length === 1
    ? Array.from(words[0]!).slice(0, 2).join('').toUpperCase()
    : getInitials(name);
};

export const GroupAvatar = ({
  name,
  members,
  src,
  size = members ? 128 : 48,
  decorative = false,
  className,
}: GroupAvatarProps) => {
  const bubbles = (members ?? []).slice(0, 3).map(getInitials);
  const extra = (members?.length ?? 0) - 2;
  if (extra > 1) bubbles[2] = `+${extra}`;
  const showBubbles = !src && bubbles.length > 0;

  return (
    <span
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      className={[styles.groupAvatar, showBubbles && styles.members, className]
        .filter(Boolean)
        .join(' ')}
      style={{ '--group-size': `${size}px` } as CSSProperties}
    >
      {src && <img src={src} alt="" draggable={false} />}
      {!src && !showBubbles && getGroupInitials(name)}
      {showBubbles &&
        bubbles.map((text, index) => (
          <span key={index} className={styles.bubble}>
            {text}
          </span>
        ))}
    </span>
  );
};
