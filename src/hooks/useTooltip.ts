import {
  flip,
  offset,
  type Placement,
  shift,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
  useRole,
} from '@floating-ui/react';
import { useState } from 'react';

type UseTooltipOptions = {
  placement?: Placement;
  offset?: number;
  delay?: number;
  disabled?: boolean;
};

const defaultOptions = {
  placement: 'top' as Placement,
  offset: 6,
  delay: 400,
  disabled: false,
};

const useTooltip = (options: UseTooltipOptions = {}) => {
  const { placement, offset: offsetValue, delay, disabled } = { ...defaultOptions, ...options };
  const [isOpen, setIsOpen] = useState(false);

  const { refs: floating, floatingStyles, context } = useFloating({
    placement,
    open: isOpen,
    onOpenChange: setIsOpen,
    middleware: [offset(offsetValue), flip(), shift()],
  });

  const hover = useHover(context, { delay, enabled: !disabled });
  const focus = useFocus(context, { enabled: !disabled });
  const dismiss = useDismiss(context, { enabled: !disabled });
  const role = useRole(context, { role: 'tooltip', enabled: !disabled });

  const {
    getReferenceProps: getTriggerProps,
    getFloatingProps,
  } = useInteractions([
    hover,
    focus,
    dismiss,
    role,
  ]);

  return {
    triggerRef: floating.setReference,
    floatingRef: floating.setFloating,
    floatingStyles,
    isOpen,
    setIsOpen,
    getTriggerProps,
    getFloatingProps,
  };
};

export default useTooltip;