import type { NavigationItem, NavigationProps } from '../Navigation';
import { NavigationLink } from '../Navigation';
import styles from '../Navigation/navigation.module.css';

export type GlassTabBarProps = NavigationProps;

export const GlassTabBar = ({
  items,
  value,
  onNavigate,
  onSelect,
  label = 'Main menu',
  className,
}: GlassTabBarProps) => {
  const tabs = items.filter(item => (item.phone ?? 'tab') === 'tab');
  const separate = items.filter(item => item.phone === 'separate');

  const renderLink = (item: NavigationItem) => (
    <NavigationLink
      key={item.value}
      item={item}
      active={item.value === value}
      onNavigate={onNavigate}
      onSelect={onSelect}
    />
  );

  return (
    <nav
      aria-label={label}
      className={[styles.phone, className].filter(Boolean).join(' ')}
    >
      <div className={styles.phoneTabs}>{tabs.map(renderLink)}</div>
      {separate.map(item => (
        <div
          key={item.value}
          className={`${styles.phoneSeparate} ${
            item.value === value ? styles.phoneSeparateActive : ''
          }`}
        >
          {renderLink(item)}
        </div>
      ))}
    </nav>
  );
};
