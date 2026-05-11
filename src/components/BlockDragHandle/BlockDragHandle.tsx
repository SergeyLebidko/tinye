import { type FC } from 'react';

import DotsIcon from '../Icons/DotsIcon';
import styles from './BlockDragHandle.module.scss';

type Props = {
  left: number;
  top: number;
  onDragEnd: () => void;
  onDragStart: (event: React.DragEvent<HTMLButtonElement>) => void;
};

const BlockDragHandle: FC<Props> = ({ left, top, onDragEnd, onDragStart }) => {
  return (
    <button
      type="button"
      className={styles.dragHandle}
      style={{ left, top }}
      draggable
      aria-label="Перетащить блок"
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onMouseDown={(event) => event.stopPropagation()}
    >
      <DotsIcon className={styles.icon} />
    </button>
  );
};

export default BlockDragHandle;
