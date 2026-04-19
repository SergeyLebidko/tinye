import classNames from 'classnames';
import { observer } from 'mobx-react-lite';
import { type FC } from 'react';

import { useStore } from '../../stores/useStore';
import styles from './TextStat.module.scss';

type Props = {
  className?: string;
};

const TextStat: FC<Props> = observer(({ className }) => {
  const { documentStore } = useStore();

  return (
    <span className={classNames(styles.charCount, className)}>
      Символов: {documentStore.charCount} Слов: {documentStore.wordCount}
    </span>
  );
});

export default TextStat;
