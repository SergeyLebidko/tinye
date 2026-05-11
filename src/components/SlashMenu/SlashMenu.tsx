import { flip, FloatingPortal, offset, useFloating } from '@floating-ui/react';
import classNames from 'classnames';
import { observer } from 'mobx-react-lite';
import { type FC, useEffect, useLayoutEffect, useRef } from 'react';

import { useStore } from '../../stores/useStore';
import styles from './SlashMenu.module.scss';
import {
  executeCommand,
  getFilteredCommands,
  type SlashCommand,
  slashMenuPluginKey,
  type SlashMenuState,
} from './SlashMenuPlugin';

type Props = {
  state: SlashMenuState;
};

const SlashMenu: FC<Props> = observer(({ state }) => {
  const { documentStore } = useStore();
  const view = documentStore.view;
  const containerRef = useRef<HTMLDivElement>(null);

  const { refs, floatingStyles } = useFloating({
    placement: 'bottom-start',
    middleware: [offset(8), flip()],
  });

  useLayoutEffect(() => {
    if (!view) return;

    // Ставим меню рядом со слэшем, от которого началась команда.
    const coords = view.coordsAtPos(state.from);
    const rect = {
      x: coords.left,
      y: coords.top,
      width: 0,
      height: coords.bottom - coords.top,
      top: coords.top,
      right: coords.left,
      bottom: coords.bottom,
      left: coords.left,
    };

    refs.setReference({
      getBoundingClientRect: () => rect,
    });
  }, [view, state.from, refs]);

  useEffect(() => {
    // Клик по странице вне меню закрывает его. Клик по пункту меню обрабатывается отдельно.
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (containerRef.current?.contains(target)) return;

      const tr = view?.state.tr.setMeta(slashMenuPluginKey, { close: true });
      if (tr && view) view.dispatch(tr);
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [view]);

  const handleItemClick = (command: SlashCommand) => {
    if (!view) return;
    executeCommand(view, state, command);
  };

  const commands = getFilteredCommands(state.query);

  return (
    <FloatingPortal>
      <div
        ref={(el) => {
          // Один и тот же элемент нужен и для расчета позиции, и для проверки клика снаружи.
          refs.setFloating(el);
          (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
        }}
        className={styles.container}
        style={floatingStyles}
      >
        <div className={styles.groupLabel}>Заголовки</div>
        {commands.length === 0 ? (
          <div className={styles.emptyMessage}>Ничего не найдено</div>
        ) : (
          commands.map((cmd, index) => (
            <button
              key={cmd.id}
              className={classNames(styles.item, index === state.selectedIndex && styles.selected)}
              onMouseDown={(e) => {
                e.preventDefault();
                handleItemClick(cmd);
              }}
              type="button"
            >
              <span className={styles.headingPreview}>H{cmd.level}</span>
              <span className={styles.itemLabel}>{cmd.label}</span>
            </button>
          ))
        )}
      </div>
    </FloatingPortal>
  );
});

export default SlashMenu;
