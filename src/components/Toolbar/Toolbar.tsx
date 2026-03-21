import { useTheme } from '../../contexts/ThemeContext';
import styles from './Toolbar.module.scss';

function Toolbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.toolbar}>
      <button className={styles.themeButton} onClick={toggleTheme}>
        {theme === 'light' ? '🌙' : '☀️'}
      </button>
    </div>
  );
}

export default Toolbar;
