import classNames from 'classnames';
import { observer } from 'mobx-react-lite';
import { toggleMark } from 'prosemirror-commands';
import { type FC } from 'react';

import useTooltip from '../../hooks/useTooltip';
import { useStore } from '../../stores/useStore';
import Button from '../Button/Button';
import BoldIcon from '../Icons/BoldIcon';
import ItalicIcon from '../Icons/ItalicIcon';
import StrikethroughIcon from '../Icons/StrikethroughIcon';
import UnderlineIcon from '../Icons/UnderlineIcon';
import Tooltip from '../Tooltip/Tooltip';
import styles from './SelectionMenu.module.scss';

type Props = {
  className?: string;
};

const SelectionMenu: FC<Props> = observer(({ className }) => {
  const { documentStore } = useStore();

  const handleToggleMark = (markType: string) => {
    const { view } = documentStore;
    if (!view) return;

    const { state, dispatch } = view;
    const markSchema = state.schema.marks[markType];
    if (!markSchema) return;

    toggleMark(markSchema)(state, dispatch);
  };

  const handleMouseDown = (markType: string) => (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    handleToggleMark(markType);
  };

  const isMarkActive = (markType: string) => {
    const { state } = documentStore;
    if (!state) return false;

    const markSchema = state.schema.marks[markType];
    if (!markSchema) return false;

    const { from, to, empty, $from } = state.selection;

    if (empty) {
      return !!markSchema.isInSet(state.storedMarks ?? $from.marks());
    }

    let hasMark = false;

    state.doc.nodesBetween(from, to, (node) => {
      if (hasMark || !node.isText) return !hasMark;
      if (markSchema.isInSet(node.marks)) {
        hasMark = true;
      }
      return !hasMark;
    });

    return hasMark;
  };

  // Каждый тултип — отдельный вызов хука (фиксированное количество)
  const boldTooltip = useTooltip({ placement: 'bottom', offset: 8 });
  const italicTooltip = useTooltip({ placement: 'bottom', offset: 8 });
  const underlineTooltip = useTooltip({ placement: 'bottom', offset: 8 });
  const strikeTooltip = useTooltip({ placement: 'bottom', offset: 8 });

  return (
    <div className={classNames(styles.selectionMenuContainer, className)}>
      <Button
        ref={boldTooltip.triggerRef}
        className={styles.noPadding}
        icon={<BoldIcon className={classNames(styles.secondaryColor, isMarkActive('strong') && styles.primaryColor)} />}
        onMouseDown={handleMouseDown('strong')}
        {...boldTooltip.getTriggerProps()}
      />
      <Tooltip
        ref={boldTooltip.floatingRef}
        style={boldTooltip.floatingStyles}
        isOpen={boldTooltip.isOpen}
        {...boldTooltip.getFloatingProps()}
      >
        Жирный
      </Tooltip>

      <Button
        ref={italicTooltip.triggerRef}
        className={styles.noPadding}
        icon={<ItalicIcon className={classNames(styles.secondaryColor, isMarkActive('em') && styles.primaryColor)} />}
        onMouseDown={handleMouseDown('em')}
        {...italicTooltip.getTriggerProps()}
      />
      <Tooltip
        ref={italicTooltip.floatingRef}
        style={italicTooltip.floatingStyles}
        isOpen={italicTooltip.isOpen}
        {...italicTooltip.getFloatingProps()}
      >
        Курсив
      </Tooltip>

      <Button
        ref={underlineTooltip.triggerRef}
        className={styles.noPadding}
        icon={<UnderlineIcon className={classNames(styles.secondaryColor, isMarkActive('underline') && styles.primaryColor)} />}
        onMouseDown={handleMouseDown('underline')}
        {...underlineTooltip.getTriggerProps()}
      />
      <Tooltip
        ref={underlineTooltip.floatingRef}
        style={underlineTooltip.floatingStyles}
        isOpen={underlineTooltip.isOpen}
        {...underlineTooltip.getFloatingProps()}
      >
        Подчёркнутый
      </Tooltip>

      <Button
        ref={strikeTooltip.triggerRef}
        className={styles.noPadding}
        icon={<StrikethroughIcon className={classNames(styles.secondaryColor, isMarkActive('strike') && styles.primaryColor)} />}
        onMouseDown={handleMouseDown('strike')}
        {...strikeTooltip.getTriggerProps()}
      />
      <Tooltip
        ref={strikeTooltip.floatingRef}
        style={strikeTooltip.floatingStyles}
        isOpen={strikeTooltip.isOpen}
        {...strikeTooltip.getFloatingProps()}
      >
        Зачёркнутый
      </Tooltip>
    </div>
  );
});

export default SelectionMenu;
