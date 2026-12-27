import type { ReactNode } from 'react';
import { Logo } from '../../components/Logo';
import { GlassSidebar } from '../GlassSidebar';
import { GlassTabBar } from '../GlassTabBar';
import type { NavigationProps } from '../Navigation';
import { TabBarTablet } from '../TabBarTablet';
import styles from './AppShell.module.css';

export interface AppShellProps extends Omit<NavigationProps, 'className'> {
  children: ReactNode;
  account?: ReactNode;
  logo?: ReactNode;
}

export const AppShell = ({
  children,
  account,
  logo,
  ...navigation
}: AppShellProps) => (
  <div className={styles.shell}>
    <div className={styles.sidebar}>
      <GlassSidebar
        {...navigation}
        logo={logo ?? <Logo size={34} />}
        footer={account}
      />
    </div>
    <div className={styles.top}>
      <TabBarTablet {...navigation} logo={logo ?? <Logo size={32} />} />
    </div>
    <main className={styles.content}>{children}</main>
    <div className={styles.bottom}>
      <GlassTabBar {...navigation} />
    </div>
  </div>
);
