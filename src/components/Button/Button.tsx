import classNames from 'classnames';
import { forwardRef, type ReactNode } from 'react';

import useTooltip from '../../hooks/useTooltip';
import Tooltip from '../Tooltip/Tooltip';
import styles from './Button.module.scss';

type ButtonWithoutTooltipProps = {
  icon?: ReactNode;
  text?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonWithTooltipProps = ButtonWithoutTooltipProps & {
  tooltip: string;
};

type ButtonProps = ButtonWithoutTooltipProps & {
  tooltip?: string;
};

const ButtonWithoutTooltip = forwardRef<HTMLButtonElement, ButtonWithoutTooltipProps>(({ className, icon, text, ...rest }, ref) => {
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
});


const ButtonWithTooltip = forwardRef<HTMLButtonElement, ButtonWithTooltipProps>(({ tooltip, className, icon, text, ...rest }, ref) => {
  const {
    triggerRef,
    floatingRef,
    floatingStyles,
    isOpen,
    getTriggerProps,
    getFloatingProps,
  } = useTooltip({ placement: 'bottom', offset: 8 });
  const hasIconAndText = icon && text;

  return (
    <>
      <button
        ref={ref}
        className={classNames(styles.button, className)}
        {...rest}
      >
        <span
          ref={triggerRef}
          className={classNames(styles.tooltipTrigger, hasIconAndText ? styles.withIconAndText : undefined)}
          {...getTriggerProps()}
        >
          {icon}
          {text}
        </span>
      </button>
      <Tooltip
        ref={floatingRef}
        style={floatingStyles}
        isOpen={isOpen}
        {...getFloatingProps()}
      >
        {tooltip}
      </Tooltip>
    </>
  );
});


const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ tooltip, ...rest }, ref) => {
  if (tooltip) {
    return <ButtonWithTooltip ref={ref} tooltip={tooltip} {...rest} />;
  }

  return <ButtonWithoutTooltip ref={ref} {...rest} />;
});

export default Button;
