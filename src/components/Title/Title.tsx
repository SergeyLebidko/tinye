import classNames from 'classnames';
import { type ClipboardEvent, type FC, type FormEvent,type KeyboardEvent } from 'react';

import styles from './Title.module.scss';

type Props = {
  className?: string;
}

const Title: FC<Props> = ({ className }) => {
  const handlePaste = (e: ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text/plain').replace(/[\r\n]+/g, ' ');
    document.execCommand('insertText', false, text);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
    }
  };

  const handleInput = (e: FormEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    if (target.innerHTML === '<br>') {
      target.innerHTML = '';
    }
  };

  return (
    <div
      contentEditable="true"
      className={classNames(styles.title, className)}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      onInput={handleInput}
    />
  );
};

export default Title;