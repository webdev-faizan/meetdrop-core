export type ClassValue = string | number | false | null | undefined;

/** Joins class names, skipping falsy values: cn('a', cond && 'b') */
export const cn = (...values: ClassValue[]): string => values.filter(Boolean).join(' ');
