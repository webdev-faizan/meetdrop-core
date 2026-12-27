import type { ReactNode } from 'react';
import type { NavigationProps } from '../Navigation';
import { NavigationLink } from '../Navigation';
import styles from '../Navigation/navigation.module.css';

export interface TabBarTabletProps extends NavigationProps {
  logo?: ReactNode;
}

export const TabBarTablet = ({
  items,
  value,
  onNavigate,
  onSelect,
  label = 'Main menu',
  logo,
  className,
}: TabBarTabletProps) => (
  <div className={[styles.tablet, className].filter(Boolean).join(' ')}>
    {logo}
    <nav aria-label={label} className={styles.tabletNav}>
      {items.map(item => (
        <NavigationLink
          key={item.value}
          item={item}
          active={item.value === value}
          onNavigate={onNavigate}
          onSelect={onSelect}
        />
      ))}
    </nav>
  </div>
);
