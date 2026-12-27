import type { SVGProps } from 'react';
import styles from './Logo.module.css';

export interface LogoProps extends Omit<
  SVGProps<SVGSVGElement>,
  'children' | 'width' | 'height'
> {
  size?: number;
  showName?: boolean;
  title?: string;
}

export const Logo = ({
  size = 34,
  showName = false,
  title = 'MeetDrop',
  className,
  ...rest
}: LogoProps) => {
  const mark = (
    <svg
      {...rest}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role={showName ? undefined : 'img'}
      aria-label={showName ? undefined : title}
      aria-hidden={showName || undefined}
      className={
        showName
          ? styles.mark
          : [styles.mark, className].filter(Boolean).join(' ')
      }
    >
      <g className={styles.brand}>
        <path d="M.049 13.38c0-11.096 11.958-17.697 21.142-10.14L32 12.424v32.334L20.043 60.83C12.007 68.005.049 62.169.049 51.646V13.38Z" />
        <path d="M63.952 13.38c0-11.096-11.958-17.697-21.142-10.14L32 12.424v32.334L43.958 60.83c8.036 7.175 19.994 1.339 19.994-9.184V13.38Z" />
        <path d="M.049 29.26c0-7.748 6.792-10.714 12.628-6.026L32 39.4 20.043 60.83C12.007 68.005.049 62.169.049 51.646V29.261ZM63.952 29.26c0-7.748-6.792-10.714-12.628-6.026L32 39.4l11.958 21.43c8.036 7.174 19.994 1.338 19.994-9.185V29.261Z" />
      </g>
      <path
        className={styles.home}
        d="M32 12.424c5.358 5.357 12.82 12.723 16.264 17.506 3.635 5.07 5.07 9.854 3.443 15.115-2.104 6.984-9.088 12.532-19.706 12.532-10.619 0-17.602-5.548-19.707-12.532-1.626-5.26-.191-10.044 3.444-15.115C19.182 25.147 26.644 17.781 32 12.424Z"
      />
      <g className={styles.brand}>
        <path d="M34.275 31.654H22.03a4.113 4.113 0 0 0-4.114 4.114v10.523a4.113 4.113 0 0 0 4.114 4.113h12.245a4.113 4.113 0 0 0 4.113-4.113V35.768a4.113 4.113 0 0 0-4.113-4.114Z" />
        <path d="M39.63 36.82c0-.957.479-1.818 1.245-2.391l4.304-2.966c1.34-.957 3.062 0 3.062 1.626v15.976c0 1.626-1.722 2.583-3.062 1.626l-4.304-2.965a2.989 2.989 0 0 1-1.244-2.392V36.82Z" />
      </g>
    </svg>
  );

  if (!showName) return mark;

  return (
    <span className={[styles.logo, className].filter(Boolean).join(' ')}>
      {mark}
      <span className={styles.name}>{title}</span>
    </span>
  );
};
