import { observer } from 'mobx-react-lite';

import { useStore } from '../../stores/useStore';
import styles from './TextStat.module.scss';


const TextStat = observer(() => {
  const { documentStore } = useStore();

  return (
    <span className={styles.charCount}>Символов: {documentStore.charCount} Слов: {documentStore.wordCount}</span>
  );
});

export default TextStat;