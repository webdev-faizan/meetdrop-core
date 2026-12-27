import { File, Image, Music, Video } from 'lucide-react';
import { getFileKind } from './fileDetails';

const ICONS = { video: Video, image: Image, audio: Music, other: File };

export const FileKindIcon = ({
  type,
  size,
}: {
  type?: string;
  size: number;
}) => {
  const Icon = ICONS[getFileKind(type)];
  return <Icon size={size} aria-hidden />;
};
