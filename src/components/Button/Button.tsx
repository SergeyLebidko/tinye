import classNames from 'classnames';
import { forwardRef, type ReactNode } from 'react';

import styles from './Button.module.scss';

type Props = {
  icon?: ReactNode;
  text?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = forwardRef<HTMLButtonElement, Props>(
  ({ className, icon, text, ...rest }, ref) => {
    const hasIconAndText = icon && text;

    return (
      <button
        ref={ref}
        className={classNames(styles.button, hasIconAndText ? styles.withIconAndText : undefined, className)}
        {...rest}
      >
        {icon}
        {text}
      </button>
    );
  },
);

export default Button;
