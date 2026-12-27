const UNITS = ['B', 'KB', 'MB', 'GB', 'TB'];

/** Human-readable file size: formatBytes(1536) → "1.5 KB" */
export const formatBytes = (bytes: number, decimals = 1): string => {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const exponent = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), UNITS.length - 1);
  const value = bytes / Math.pow(1024, exponent);
  return `${parseFloat(value.toFixed(decimals))} ${UNITS[exponent]}`;
};
