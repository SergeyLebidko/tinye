import classNames from 'classnames';
import { observer } from 'mobx-react-lite';
import { type FC } from 'react';

import { useTheme } from '../../contexts/ThemeContext';
import { useStore } from '../../stores/useStore';
import Button from '../Button/Button';
import LogoIcon from '../Icons/LogoIcon';
import MoonIcon from '../Icons/MoonIcon';
import SunIcon from '../Icons/SunIcon';
import styles from './Toolbar.module.scss';

type Props = {
  className?: string;
};

const Toolbar: FC<Props> = observer(({ className }) => {
  const { theme, toggleTheme } = useTheme();
  const { documentStore } = useStore();

  return (
    <div className={classNames(styles.toolbar, className)}>
      <Button
        className={styles.menuButton}
        icon={<LogoIcon />}
      />
      <span className={styles.charCount}>Символов: {documentStore.charCount} Слов: {documentStore.wordCount}</span>
      <Button
        onClick={toggleTheme}
        className={styles.themeButton}
        icon={theme === 'light' ? <MoonIcon /> : <SunIcon />}
      />
    </div>
  );
});

export default Toolbar;
