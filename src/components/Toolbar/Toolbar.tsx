import classNames from 'classnames';
import { observer } from 'mobx-react-lite';
import { type FC } from 'react';

import { useTheme } from '../../contexts/ThemeContext';
import Button from '../Button/Button';
import LogoIcon from '../Icons/LogoIcon';
import MoonIcon from '../Icons/MoonIcon';
import SunIcon from '../Icons/SunIcon';
import TextStat from '../TextStat/TextStat';
import styles from './Toolbar.module.scss';

type Props = {
  className?: string;
};

const Toolbar: FC<Props> = observer(({ className }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={classNames(styles.toolbar, className)}>
      <Button
        className={styles.menuButton}
        icon={<LogoIcon />}
      />
      <TextStat />
      <Button
        onClick={toggleTheme}
        className={styles.themeButton}
        icon={theme === 'light' ? <MoonIcon /> : <SunIcon />}
      />
    </div>
  );
});

export default Toolbar;
