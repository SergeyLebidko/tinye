import { useTheme } from '../../contexts/ThemeContext';
import LogoIcon from '../Icons/LogoIcon';
import MoonIcon from '../Icons/MoonIcon';
import SunIcon from '../Icons/SunIcon';
import styles from './Toolbar.module.scss';

function Toolbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.toolbar}>
      <button>
        <LogoIcon />
      </button>
      <button className={styles.themeButton} onClick={toggleTheme}>
        {theme === 'light' ? <MoonIcon /> : <SunIcon />}
      </button>
    </div>
  );
}

export default Toolbar;
