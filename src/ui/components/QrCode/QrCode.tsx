import { useMemo, type ReactNode } from 'react';
import { encode } from 'uqr';
import styles from './QrCode.module.css';

export interface QrCodeProps {
  value: string;
  label?: string;
  size?: number;
  logo?: ReactNode;
  className?: string;
}

const LOGO_SHARE = 0.22;

export const QrCode = ({
  value,
  label = 'QR code',
  size = 196,
  logo,
  className,
}: QrCodeProps) => {
  const hasLogo = Boolean(logo);
  const { path, count } = useMemo(() => {
    const code = encode(value, { ecc: hasLogo ? 'H' : 'M', border: 0 });
    const center = code.size / 2;
    const gap = hasLogo ? (code.size * LOGO_SHARE) / 2 + 0.5 : 0;
    const isUnderLogo = (row: number, column: number) =>
      Math.abs(row + 0.5 - center) < gap &&
      Math.abs(column + 0.5 - center) < gap;

    return {
      count: code.size,
      path: code.data
        .flatMap((cells, row) =>
          cells.map((isDark, column) =>
            isDark && !isUnderLogo(row, column)
              ? `M${column} ${row}h1v1h-1z`
              : '',
          ),
        )
        .join(''),
    };
  }, [value, hasLogo]);

  return (
    <div
      role="img"
      aria-label={label}
      className={[styles.plate, className].filter(Boolean).join(' ')}
      style={{ maxWidth: size + 28 }}
    >
      <svg
        viewBox={`0 0 ${count} ${count}`}
        shapeRendering="crispEdges"
        aria-hidden
        className={styles.code}
      >
        <path d={path} />
      </svg>
      {logo && (
        <span className={styles.logo} aria-hidden>
          {logo}
        </span>
      )}
    </div>
  );
};
