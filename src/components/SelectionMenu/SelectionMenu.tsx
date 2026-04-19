import classNames from 'classnames';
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

const SelectionMenu: FC<Props> = ({ className }) => {
  const { documentStore } = useStore();

  const handleToggleMark = (markType: string) => {
    const { view } = documentStore;
    if (!view) return;

    const { state, dispatch } = view;
    const markSchema = state.schema.marks[markType];
    if (!markSchema) return;

    // Применяет/снимает mark (стиль) с выделенного текста
    toggleMark(markSchema)(state, dispatch);
  };

  const handleMouseDown = (markType: string) => (e: React.MouseEvent<HTMLButtonElement>) => {
    // preventDefault() предотвращает потерю фокуса редактором при клике,
    // что сохраняет выделение текста для применения стиля
    e.preventDefault();
    handleToggleMark(markType);
  };

  return (
    <div className={classNames(styles.selectionMenuContainer, className)}>
      <Button icon={<BoldIcon />} onMouseDown={handleMouseDown('strong')} />
      <Button icon={<ItalicIcon />} onMouseDown={handleMouseDown('em')} />
      <Button icon={<UnderlineIcon />} onMouseDown={handleMouseDown('underline')} />
      <Button icon={<StrikethroughIcon />} onMouseDown={handleMouseDown('strike')} />
    </div>
  );
};

export default SelectionMenu;