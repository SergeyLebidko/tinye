import classNames from 'classnames';
import { type FC } from 'react';

import Editor from '../Editor/Editor';
import Title from '../Title/Title';
import styles from './Document.module.scss';

type Props = {
  className?: string;
}

const Document: FC<Props> = ({ className }) => {
  return (
    <div className={classNames(styles.documentContainer, className)} >
      <Title />
      <Editor className={styles.editorContainer} />
    </div>
  );
};

export default Document;