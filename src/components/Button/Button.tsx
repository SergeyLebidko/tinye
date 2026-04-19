import classNames from 'classnames';
import { type FC, type ReactNode } from 'react';

import styles from './Button.module.scss';

type Props = {
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onMouseDown?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  icon?: ReactNode;
  text?: string;
};

const Button: FC<Props> = ({ className, onClick, onMouseDown, icon, text }) => {
  const hasIconAndText = icon && text;

  return (
    <button
      className={classNames(styles.button, hasIconAndText ? styles.withIconAndText : undefined, className)}
      onClick={onClick}
      onMouseDown={onMouseDown}
    >
      {icon}
      {text}
    </button>
  );
};

export default Button;
