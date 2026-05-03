import classNames from 'classnames';
import { observer } from 'mobx-react-lite';
import { type FC } from 'react';

import { useTheme } from '../../contexts/ThemeContext';
import { useStore } from '../../stores/useStore';
import Button from '../Button/Button';
import LogoIcon from '../Icons/LogoIcon';
import MoonIcon from '../Icons/MoonIcon';
import SunIcon from '../Icons/SunIcon';
import SelectionMenu from '../SelectionMenu/SelectionMenu';
import TextStat from '../TextStat/TextStat';
import styles from './Toolbar.module.scss';

type Props = {
  className?: string;
};

const Toolbar: FC<Props> = observer(({ className }) => {
  const { theme, toggleTheme } = useTheme();
  const { documentStore } = useStore();

  const selection = documentStore.selection;

  return (
    <div className={classNames(styles.toolbar, className)}>
      <Button
        className={styles.menuButton}
        icon={<LogoIcon />}
        tooltip="Меню"
      />

      <div className={styles.content}>
        {selection?.empty ? <TextStat /> : <SelectionMenu />}
      </div>

      <Button
        onClick={toggleTheme}
        className={styles.themeButton}
        icon={theme === 'light' ? <MoonIcon /> : <SunIcon />}
        tooltip={theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
      />
    </div>
  );
});

export default Toolbar;
