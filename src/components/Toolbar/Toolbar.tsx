import { type FC } from 'react';
import classNames from 'classnames';
import { useTheme } from '../../contexts/ThemeContext';
import MoonIcon from '../Icons/MoonIcon';
import SunIcon from '../Icons/SunIcon';
import Button from '../Button/Button';
import styles from './Toolbar.module.scss';
import LogoIcon from '../Icons/LogoIcon';

type Props = {
  className?: string;
};

const Toolbar: FC<Props> = ({ className }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={classNames(styles.toolbar, className)}>
      <Button
        className={styles.menuButton}
        icon={<LogoIcon />}
      />
      <Button
        onClick={toggleTheme}
        className={styles.themeButton}
        icon={theme === 'light' ? <MoonIcon /> : <SunIcon />}
      />
    </div>
  );
};

export default Toolbar;
