import { FloatingPortal } from '@floating-ui/react';
import classNames from 'classnames';
import { forwardRef, type ReactNode } from 'react';

import styles from './Tooltip.module.scss';

type Props = {
  isOpen: boolean;
  children: ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;

const Tooltip = forwardRef<HTMLDivElement, Props>(({ isOpen, className, children, ...rest }, ref) => {
  if (!isOpen) return null;

  return (
    <FloatingPortal>
      <div ref={ref} className={classNames(styles.tooltip, className)} {...rest}>
        {children}
      </div>
    </FloatingPortal>
  );
});

export default Tooltip;
