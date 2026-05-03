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

const ButtonWithoutTooltip = forwardRef<HTMLButtonElement, ButtonWithoutTooltipProps>(({ className, icon, text, disabled, ...rest }, ref) => {
  const hasIconAndText = icon && text;

  return (
    <button
      ref={ref}
      className={classNames(
        styles.button,
        disabled && styles.disabled,
        hasIconAndText ? styles.withIconAndText : undefined,
        className,
      )}
      {...rest}
    >
      {icon}
      {text}
    </button>
  );
});


const ButtonWithTooltip = forwardRef<HTMLButtonElement, ButtonWithTooltipProps>(({ tooltip, className, icon, text, disabled, ...rest }, ref) => {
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
        className={classNames(
          styles.button,
          disabled && styles.disabled,
          className,
        )}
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


const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ tooltip, onMouseDown, onClick, disabled, ...rest }, ref) => {
  const handleMouseDown = disabled
    ? (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
    }
    : onMouseDown;

  const handleClick = disabled
    ? (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
    }
    : onClick;

  const props = { onMouseDown: handleMouseDown, onClick: handleClick, disabled, ...rest };

  if (tooltip) {
    return <ButtonWithTooltip ref={ref} tooltip={tooltip} {...props} />;
  }

  return <ButtonWithoutTooltip ref={ref} {...props} />;
});

export default Button;
