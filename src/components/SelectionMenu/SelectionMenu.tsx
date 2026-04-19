import classNames from 'classnames';
import { observer } from 'mobx-react-lite';
import { toggleMark } from 'prosemirror-commands';
import { type FC } from 'react';

import { useStore } from '../../stores/useStore';
import Button from '../Button/Button';
import BoldIcon from '../Icons/BoldIcon';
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

  const handleMouseDown = (markType: string) => (e: React.MouseEvent<HTMLButtonElement>) => {
    // Сохраняет текущее выделение в редакторе, чтобы команда метки применилась к нему.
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
      // Для пустого выделения ориентируемся на сохранённые метки или метки в текущей позиции курсора.
      return !!markSchema.isInSet(state.storedMarks ?? $from.marks());
    }

    let hasMark = false;

    state.doc.nodesBetween(from, to, (node) => {
      if (hasMark || !node.isText) return !hasMark;

      if (markSchema.isInSet(node.marks)) {
        hasMark = true;
      }

      // Останавливаем обход сразу после первого найденного текстового узла с нужной меткой.
      return !hasMark;
    });

    return hasMark;
  };

  return (
    <div className={classNames(styles.selectionMenuContainer, className)}>
      <Button
        className={styles.noPadding}
        icon={<BoldIcon className={classNames(styles.secondaryColor, isMarkActive('strong') && styles.primaryColor)} />}
        onMouseDown={handleMouseDown('strong')}
      />
      <Button
        className={styles.noPadding}
        icon={<ItalicIcon className={classNames(styles.secondaryColor, isMarkActive('em') && styles.primaryColor)} />}
        onMouseDown={handleMouseDown('em')}
      />
      <Button
        className={styles.noPadding}
        icon={<UnderlineIcon className={classNames(styles.secondaryColor, isMarkActive('underline') && styles.primaryColor)} />}
        onMouseDown={handleMouseDown('underline')}
      />
      <Button
        className={styles.noPadding}
        icon={<StrikethroughIcon className={classNames(styles.secondaryColor, isMarkActive('strike') && styles.primaryColor)} />}
        onMouseDown={handleMouseDown('strike')}
      />
    </div>
  );
});

export default SelectionMenu;
