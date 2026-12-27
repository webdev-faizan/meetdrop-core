import type { Presence } from '../PicturePicker';

export const joinClasses = (...names: (string | false | undefined)[]) =>
  names.filter(Boolean).join(' ');

export const getPresenceText = (presence?: Presence) =>
  presence && (presence === 'online' ? 'Online' : 'Offline');

export const formatDuration = (seconds: number) => {
  const total = Math.max(0, Math.round(seconds));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const rest = String(total % 60).padStart(2, '0');
  return hours
    ? `${hours}:${String(minutes).padStart(2, '0')}:${rest}`
    : `${minutes}:${rest}`;
};
