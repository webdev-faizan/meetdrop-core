import styles from './Skeleton.module.css';

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  circle?: boolean;
  className?: string;
}

export const Skeleton = ({
  width = '100%',
  height = 14,
  circle = false,
  className,
}: SkeletonProps) => (
  <span
    aria-hidden
    className={[styles.block, circle && styles.circle, className]
      .filter(Boolean)
      .join(' ')}
    style={{ width, height }}
  />
);

export interface SkeletonListProps {
  rows?: number;
  label?: string;
  showAvatar?: boolean;
  className?: string;
}

const WIDTHS = ['62%', '48%', '56%', '40%'];

export const SkeletonList = ({
  rows = 4,
  label = 'Loading',
  showAvatar = true,
  className,
}: SkeletonListProps) => (
  <div
    role="status"
    aria-label={label}
    className={[styles.list, className].filter(Boolean).join(' ')}
  >
    {Array.from({ length: rows }, (_, index) => (
      <div key={index} className={styles.row}>
        {showAvatar && <Skeleton circle width={44} height={44} />}
        <div className={styles.lines}>
          <Skeleton width={WIDTHS[index % WIDTHS.length]} />
          <Skeleton width="26%" height={10} />
        </div>
      </div>
    ))}
  </div>
);
