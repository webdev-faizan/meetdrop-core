export type FileRejectReason = 'type' | 'size' | 'folder' | 'count';

export interface RejectedFile {
  name: string;
  reason: FileRejectReason;
}

export interface FileRules {
  accept?: string;
  maxSize?: number;
  multiple: boolean;
}

const matchesType = (file: File, accept: string) =>
  accept
    .split(',')
    .map(rule => rule.trim().toLowerCase())
    .filter(Boolean)
    .some(rule => {
      if (rule.startsWith('.')) return file.name.toLowerCase().endsWith(rule);
      if (rule.endsWith('/*')) return file.type.startsWith(rule.slice(0, -1));
      return file.type === rule;
    });

export const readDroppedFiles = (transfer: DataTransfer) => {
  const files: File[] = [];
  const folders: RejectedFile[] = [];

  Array.from(transfer.items).forEach(item => {
    if (item.kind !== 'file') return;
    const entry = item.webkitGetAsEntry?.();
    if (entry?.isDirectory) {
      folders.push({ name: entry.name, reason: 'folder' });
      return;
    }
    const file = item.getAsFile();
    if (file) files.push(file);
  });

  return { files, folders };
};

export const checkFiles = (
  files: File[],
  { accept, maxSize, multiple }: FileRules,
) => {
  const accepted: File[] = [];
  const rejected: RejectedFile[] = [];

  files.forEach(file => {
    let reason: FileRejectReason | undefined;
    if (accept && !matchesType(file, accept)) reason = 'type';
    else if (maxSize !== undefined && file.size > maxSize) reason = 'size';
    else if (!multiple && accepted.length) reason = 'count';

    if (reason) rejected.push({ name: file.name, reason });
    else accepted.push(file);
  });

  return { accepted, rejected };
};
