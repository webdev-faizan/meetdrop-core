import beard from '../../assets/avatars/beard.svg';
import bun from '../../assets/avatars/bun.svg';
import cat from '../../assets/avatars/cat.svg';
import curly from '../../assets/avatars/curly.svg';
import glasses from '../../assets/avatars/glasses.svg';
import headset from '../../assets/avatars/headset.svg';
import hijab from '../../assets/avatars/hijab.svg';
import hoodie from '../../assets/avatars/hoodie.svg';
import longHair from '../../assets/avatars/long-hair.svg';
import robot from '../../assets/avatars/robot.svg';
import silver from '../../assets/avatars/silver.svg';
import woolCap from '../../assets/avatars/wool-cap.svg';

interface DrawnPicture {
  label: string;
  image: string;
}

interface InitialsPicture {
  label: string;
  background: string;
  color: string;
}

const DRAWN = {
  beard: { label: 'Beard', image: beard },
  hijab: { label: 'Hijab', image: hijab },
  glasses: { label: 'Glasses', image: glasses },
  'long-hair': { label: 'Long hair', image: longHair },
  'wool-cap': { label: 'Wool cap', image: woolCap },
  curly: { label: 'Curly hair', image: curly },
  headset: { label: 'Headset', image: headset },
  bun: { label: 'Hair bun', image: bun },
  silver: { label: 'Silver hair', image: silver },
  hoodie: { label: 'Hoodie', image: hoodie },
  cat: { label: 'Cat', image: cat },
  robot: { label: 'Robot', image: robot },
} satisfies Record<string, DrawnPicture>;

const INITIALS = {
  'initials-green': {
    label: 'Initials on green',
    background: '#6ec531',
    color: '#111827',
  },
  'initials-forest': {
    label: 'Initials on dark green',
    background: '#2f6410',
    color: '#ffffff',
  },
  'initials-ink': {
    label: 'Initials on black',
    background: '#111827',
    color: '#ffffff',
  },
  'initials-mint': {
    label: 'Initials on mint',
    background: '#cdebb6',
    color: '#2f6410',
  },
  'initials-gold': {
    label: 'Initials on gold',
    background: '#e9b949',
    color: '#111827',
  },
  'initials-grey': {
    label: 'Initials on grey',
    background: '#4b5563',
    color: '#ffffff',
  },
} satisfies Record<string, InitialsPicture>;

export type AvatarPicture = keyof typeof DRAWN | keyof typeof INITIALS;

export const PICTURES: Record<AvatarPicture, DrawnPicture | InitialsPicture> = {
  ...DRAWN,
  ...INITIALS,
};

export const ALL_PICTURES = Object.keys(PICTURES) as AvatarPicture[];

export const getInitials = (name: string) => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = Array.from(words[0] ?? '')[0] ?? '?';
  const last =
    words.length > 1 ? Array.from(words[words.length - 1] ?? '')[0] : '';
  return `${first}${last ?? ''}`.toUpperCase();
};
