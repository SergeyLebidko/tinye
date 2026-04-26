import classNames from 'classnames';
import { observer } from 'mobx-react-lite';
import { type FC } from 'react';

import { useTheme } from '../../contexts/ThemeContext';
import useTooltip from '../../hooks/useTooltip';
import { useStore } from '../../stores/useStore';
import Button from '../Button/Button';
import LogoIcon from '../Icons/LogoIcon';
import MoonIcon from '../Icons/MoonIcon';
import SunIcon from '../Icons/SunIcon';
import SelectionMenu from '../SelectionMenu/SelectionMenu';
import TextStat from '../TextStat/TextStat';
import Tooltip from '../Tooltip/Tooltip';
import styles from './Toolbar.module.scss';

type Props = {
  className?: string;
};

const Toolbar: FC<Props> = observer(({ className }) => {
  const { theme, toggleTheme } = useTheme();
  const { documentStore } = useStore();

  const selection = documentStore.selection;

  const logoTooltip = useTooltip({ placement: 'bottom', offset: 8 });
  const themeTooltip = useTooltip({ placement: 'bottom', offset: 8 });

  return (
    <div className={classNames(styles.toolbar, className)}>
      <Button
        ref={logoTooltip.triggerRef}
        className={styles.menuButton}
        icon={<LogoIcon />}
        {...logoTooltip.getTriggerProps()}
      />
      <Tooltip
        ref={logoTooltip.floatingRef}
        style={logoTooltip.floatingStyles}
        isOpen={logoTooltip.isOpen}
        {...logoTooltip.getFloatingProps()}
      >
        Меню
      </Tooltip>

      <div className={styles.content}>
        {selection?.empty ? <TextStat /> : <SelectionMenu />}
      </div>

      <Button
        ref={themeTooltip.triggerRef}
        onClick={toggleTheme}
        className={styles.themeButton}
        icon={theme === 'light' ? <MoonIcon /> : <SunIcon />}
        {...themeTooltip.getTriggerProps()}
      />
      <Tooltip
        ref={themeTooltip.floatingRef}
        style={themeTooltip.floatingStyles}
        isOpen={themeTooltip.isOpen}
        {...themeTooltip.getFloatingProps()}
      >
        {theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
      </Tooltip>
    </div>
  );
});

export default Toolbar;
