import { HeaderNavigation } from './components/header-navigation/header-navigation';
import styles from './header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <HeaderNavigation />
    </header>
  );
}
