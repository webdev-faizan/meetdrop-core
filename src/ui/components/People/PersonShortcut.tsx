import type { MouseEventHandler } from 'react';
import { Avatar, type AvatarProps } from '../PicturePicker';
import styles from './People.module.css';

export interface PersonShortcutProps extends Pick<
  AvatarProps,
  'picture' | 'src' | 'presence'
> {
  name: string;
  label?: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  className?: string;
}

export const PersonShortcut = ({
  name,
  picture = 'soft',
  src,
  presence,
  label = presence ? `${name}, ${presence}` : name,
  href,
  onClick,
  className,
}: PersonShortcutProps) => {
  const shared = {
    'aria-label': label,
    className: [styles.shortcut, className].filter(Boolean).join(' '),
    onClick,
    children: (
      <>
        <Avatar
          decorative
          name={name}
          picture={picture}
          src={src}
          presence={presence}
          size={64}
        />
        <span className={styles.shortcutName}>{name}</span>
      </>
    ),
  };

  return href === undefined ? (
    <button type="button" {...shared} />
  ) : (
    <a href={href} {...shared} />
  );
};
