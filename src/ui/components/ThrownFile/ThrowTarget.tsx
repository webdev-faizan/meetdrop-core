import type { CSSProperties, ReactNode } from 'react';
import { Check, Send, X } from 'lucide-react';
import { GlassIconButton } from '../GlassIconButton';
import { EVERYONE, useThrow } from './ThrowContext';
import { ThrownFile } from './ThrownFile';
import styles from './ThrownFile.module.css';

export interface ThrowTransfer {
  status: 'waiting' | 'sending' | 'delivered';
  value?: number;
  detail?: string;
  type?: string;
}

export interface ThrowTargetProps {
  id: string;
  name: string;
  children: ReactNode;
  transfer?: ThrowTransfer;
  onCancel?: () => void;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}

export const ThrowTarget = ({
  id,
  name,
  children,
  transfer,
  onCancel,
  disabled = false,
  className,
  style,
}: ThrowTargetProps) => {
  const { aimed } = useThrow('ThrowTarget');
  const isAimed = aimed === id && !disabled;
  const isMarked = isAimed || (aimed === EVERYONE && !disabled);
  const isDimmed = aimed !== null && !isMarked;
  const isDelivered = transfer?.status === 'delivered';
  const percent = Math.round(Math.min(Math.max(transfer?.value ?? 0, 0), 100));

  return (
    <div
      data-throw-id={disabled ? undefined : id}
      data-throw-name={disabled ? undefined : name}
      className={[
        styles.target,
        (isMarked || isDelivered) && styles.marked,
        isDimmed && styles.dimmed,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
    >
      <div className={styles.content}>{children}</div>

      {isAimed && (
        <div className={styles.overlay} aria-hidden>
          <span className={styles.aim}>
            <Send size={20} />
            <span className={styles.long}>Let go to send to {name}</span>
            <span className={styles.short}>Let go to send</span>
          </span>
        </div>
      )}

      {transfer && !isDelivered && (
        <div
          className={styles.ring}
          style={
            {
              '--progress': transfer.status === 'sending' ? percent : 0,
            } as CSSProperties
          }
        />
      )}

      {transfer && !isAimed && (
        <div className={styles.overlay}>
          {isDelivered ? (
            <span className={styles.done} aria-hidden>
              <Check />
            </span>
          ) : (
            <ThrownFile
              name=""
              type={transfer.type}
              state="flying"
              className={styles.landed}
            />
          )}

          <div className={styles.status}>
            <span role="status" className={styles.statusText}>
              {transfer.status === 'waiting' && (
                <>
                  <span className={styles.long}>
                    Waiting for {name} to accept
                  </span>
                  <span className={styles.short}>Waiting</span>
                </>
              )}
              {transfer.status === 'sending' && (
                <span className={styles.hidden}>Sending to {name}</span>
              )}
              {isDelivered && (
                <>
                  <span className={styles.long}>Delivered to {name}</span>
                  <span className={styles.short}>Delivered</span>
                </>
              )}
            </span>
            {transfer.status === 'sending' && (
              <span
                role="progressbar"
                aria-label={`Sending to ${name}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
                aria-valuetext={[`${percent}%`, transfer.detail]
                  .filter(Boolean)
                  .join(', ')}
                className={styles.percent}
              >
                {percent}%
                {transfer.detail && (
                  <span className={`${styles.long} ${styles.detail}`}>
                    {transfer.detail}
                  </span>
                )}
              </span>
            )}
            {onCancel && !isDelivered && (
              <GlassIconButton
                label={`Stop sending to ${name}`}
                size="medium"
                onClick={onCancel}
              >
                <X />
              </GlassIconButton>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
