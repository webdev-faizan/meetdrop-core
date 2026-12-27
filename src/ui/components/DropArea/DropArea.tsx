import { useRef, useState, type DragEvent, type ReactNode } from 'react';
import { Upload } from 'lucide-react';
import { GlassButton } from '../GlassButton';
import { checkFiles, readDroppedFiles, type RejectedFile } from './fileRules';
import styles from './DropArea.module.css';

export interface DropAreaProps {
  onFiles: (files: File[]) => void;
  onReject?: (files: RejectedFile[]) => void;
  title?: ReactNode;
  description?: ReactNode;
  dropTitle?: ReactNode;
  buttonText?: ReactNode;
  media?: ReactNode;
  showRings?: boolean;
  accept?: string;
  maxSize?: number;
  multiple?: boolean;
  compact?: boolean;
  disabled?: boolean;
  className?: string;
}

const hasFiles = (event: DragEvent) =>
  Array.from(event.dataTransfer.types).includes('Files');

export const DropArea = ({
  onFiles,
  onReject,
  title = 'Drop files to send',
  description,
  dropTitle = 'Let go to add them',
  buttonText = 'Choose files',
  media,
  showRings = Boolean(media),
  accept,
  maxSize,
  multiple = true,
  compact = false,
  disabled = false,
  className,
}: DropAreaProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOver, setIsOver] = useState(false);

  const addFiles = (files: File[], folders: RejectedFile[] = []) => {
    const { accepted, rejected } = checkFiles(files, {
      accept,
      maxSize,
      multiple,
    });
    const problems = [...folders, ...rejected];
    if (accepted.length) onFiles(accepted);
    if (problems.length) onReject?.(problems);
  };

  const handleDragOver = (event: DragEvent) => {
    if (!hasFiles(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = disabled ? 'none' : 'copy';
    if (!disabled) setIsOver(true);
  };

  const handleDragLeave = (event: DragEvent) => {
    const next = event.relatedTarget;
    if (next instanceof Node && event.currentTarget.contains(next)) return;
    setIsOver(false);
  };

  const handleDrop = (event: DragEvent) => {
    if (!hasFiles(event)) return;
    event.preventDefault();
    setIsOver(false);
    if (disabled) return;
    const { files, folders } = readDroppedFiles(event.dataTransfer);
    addFiles(files, folders);
  };

  return (
    <div
      className={[
        styles.area,
        compact && styles.compact,
        isOver && styles.over,
        disabled && styles.disabled,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onDragEnter={handleDragOver}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {media && (
        <div className={showRings ? styles.rings : undefined}>{media}</div>
      )}
      <div className={styles.message}>
        <span className={styles.title}>{isOver ? dropTitle : title}</span>
        {description && (
          <span className={styles.description}>{description}</span>
        )}
      </div>
      <GlassButton
        startIcon={<Upload size={20} />}
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
      >
        {buttonText}
      </GlassButton>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        hidden
        onChange={event => {
          addFiles(Array.from(event.target.files ?? []));
          event.target.value = '';
        }}
      />
    </div>
  );
};
