import classNames from 'classnames';
import { type FC, type ReactNode } from 'react';

import styles from './Button.module.scss';

type Props = {
  className?: string;
  onClick?: () => void;
  icon?: ReactNode;
  text?: string;
};

const Button: FC<Props> = ({ className, onClick, icon, text }) => {
  const hasIconAndText = icon && text;

  return (
    <button
      className={classNames(styles.button, hasIconAndText ? styles.withIconAndText : undefined, className)}
      onClick={onClick}
    >
      {icon}
      {text}
    </button>
  );
};

export default Button;
