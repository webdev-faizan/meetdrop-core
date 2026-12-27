const UNITS = ['B', 'KB', 'MB', 'GB', 'TB'];

export type FileKind = 'video' | 'image' | 'audio' | 'other';

export const formatFileSize = (bytes: number) => {
  const step = Math.min(
    bytes > 0 ? Math.floor(Math.log10(bytes) / 3) : 0,
    UNITS.length - 1,
  );
  const value = bytes / 1000 ** step;
  return `${step ? Number(value.toFixed(2)) : value} ${UNITS[step]}`;
};

export const getFileKind = (type = ''): FileKind => {
  const kind = type.split('/')[0];
  return kind === 'video' || kind === 'image' || kind === 'audio'
    ? kind
    : 'other';
};

export const describeFiles = (files: File[]) => {
  const [first] = files;
  const size = files.reduce((total, file) => total + file.size, 0);
  return {
    name: files.length === 1 && first ? first.name : `${files.length} files`,
    size,
    type: first?.type,
  };
};
