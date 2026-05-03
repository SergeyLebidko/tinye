import classNames from 'classnames';
import { observer } from 'mobx-react-lite';
import { toggleMark } from 'prosemirror-commands';
import { TextSelection } from 'prosemirror-state';
import { type FC } from 'react';

import { useStore } from '../../stores/useStore';
import Button from '../Button/Button';
import BoldIcon from '../Icons/BoldIcon';
import ClearFormatIcon from '../Icons/ClearFormatIcon';
import ItalicIcon from '../Icons/ItalicIcon';
import StrikethroughIcon from '../Icons/StrikethroughIcon';
import UnderlineIcon from '../Icons/UnderlineIcon';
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

  const handleClearFormatting = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!hasAnyMark()) return;

    const { view } = documentStore;
    if (!view) return;

    const { state, dispatch } = view;
    const { from, to } = state.selection;

    let tr = state.tr;

    Object.keys(state.schema.marks).forEach((markName) => {
      const markType = state.schema.marks[markName];
      tr = tr.removeMark(from, to, markType);
    });

    tr = tr.setSelection(TextSelection.create(tr.doc, to));

    dispatch(tr);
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

  const hasAnyMark = () => {
    return isMarkActive('strong') || isMarkActive('em') || isMarkActive('underline') || isMarkActive('strike');
  };

  return (
    <div className={classNames(styles.selectionMenuContainer, className)}>
      <Button
        className={styles.noPadding}
        icon={<BoldIcon className={classNames(styles.secondaryColor, isMarkActive('strong') && styles.primaryColor)} />}
        onMouseDown={handleMouseDown('strong')}
        tooltip="Жирный"
      />

      <Button
        className={styles.noPadding}
        icon={<ItalicIcon className={classNames(styles.secondaryColor, isMarkActive('em') && styles.primaryColor)} />}
        onMouseDown={handleMouseDown('em')}
        tooltip="Курсив"
      />

      <Button
        className={styles.noPadding}
        icon={<UnderlineIcon className={classNames(styles.secondaryColor, isMarkActive('underline') && styles.primaryColor)} />}
        onMouseDown={handleMouseDown('underline')}
        tooltip="Подчёркнутый"
      />

      <Button
        className={styles.noPadding}
        icon={<StrikethroughIcon className={classNames(styles.secondaryColor, isMarkActive('strike') && styles.primaryColor)} />}
        onMouseDown={handleMouseDown('strike')}
        tooltip="Зачёркнутый"
      />

      <Button
        className={styles.noPadding}
        disabled={!hasAnyMark()}
        icon={<ClearFormatIcon className={styles.secondaryColor} />}
        onMouseDown={handleClearFormatting}
        tooltip="Очистить форматирование"
      />
    </div>
  );
});

export default SelectionMenu;
