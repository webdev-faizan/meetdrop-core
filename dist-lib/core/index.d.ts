type ClassValue = string | number | false | null | undefined;
/** Joins class names, skipping falsy values: cn('a', cond && 'b') */
declare const cn: (...values: ClassValue[]) => string;

/** Human-readable file size: formatBytes(1536) → "1.5 KB" */
declare const formatBytes: (bytes: number, decimals?: number) => string;

export { cn, formatBytes };
export type { ClassValue };
