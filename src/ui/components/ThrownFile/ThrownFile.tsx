import { forwardRef } from 'react';
import { FileKindIcon } from './FileKindIcon';
import { formatFileSize } from './fileDetails';
import styles from './ThrownFile.module.css';

export interface ThrownFileProps {
  name: string;
  size?: number;
  type?: string;
  state?: 'holding' | 'flying';
  className?: string;
}

export const ThrownFile = forwardRef<HTMLDivElement, ThrownFileProps>(
  ({ name, size, type, state = 'holding', className }, ref) => (
    <div
      ref={ref}
      data-theme="light"
      className={[styles[state], className].filter(Boolean).join(' ')}
    >
      {state === 'flying' ? (
        <FileKindIcon type={type} size={40} />
      ) : (
        <>
          <span className={styles.icon}>
            <FileKindIcon type={type} size={22} />
          </span>
          <span className={styles.text}>
            <span className={styles.name}>{name}</span>
            {size !== undefined && (
              <span className={styles.size}>{formatFileSize(size)}</span>
            )}
          </span>
        </>
      )}
    </div>
  ),
);

ThrownFile.displayName = 'ThrownFile';
