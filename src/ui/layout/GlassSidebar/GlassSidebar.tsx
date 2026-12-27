import type { ReactNode } from 'react';
import { Tooltip } from '../../components/Tooltip';
import type { NavigationProps } from '../Navigation';
import { NavigationLink } from '../Navigation';
import styles from '../Navigation/navigation.module.css';

export interface GlassSidebarProps extends NavigationProps {
  logo?: ReactNode;
  footer?: ReactNode;
}

export const GlassSidebar = ({
  items,
  value,
  onNavigate,
  onSelect,
  label = 'Main menu',
  logo,
  footer,
  className,
}: GlassSidebarProps) => (
  <div className={[styles.sidebar, className].filter(Boolean).join(' ')}>
    {logo && <div className={styles.sidebarLogo}>{logo}</div>}
    <nav aria-label={label} className={styles.sidebarNav}>
      {items.map(item => (
        <Tooltip key={item.value} content={item.label} side="right" asLabel>
          <NavigationLink
            item={item}
            active={item.value === value}
            iconOnly
            onNavigate={onNavigate}
            onSelect={onSelect}
          />
        </Tooltip>
      ))}
    </nav>
    {footer && <div className={styles.sidebarFooter}>{footer}</div>}
  </div>
);
