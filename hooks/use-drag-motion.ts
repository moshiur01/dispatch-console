import type { DropAnimation } from '@dnd-kit/core';
import useMediaQuery from '@mui/material/useMediaQuery';

const DURATION = 220;
const EASING = 'cubic-bezier(0.2, 0, 0, 1)';

const DROP_ANIMATION: DropAnimation = { duration: DURATION, easing: EASING };
const SORT_TRANSITION = { duration: DURATION, easing: EASING };

/** One timing for every drag, switched off for people who prefer less motion. */
export function useDragMotion() {
  const isReduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  return {
    dropAnimation: isReduced ? null : DROP_ANIMATION,
    sortTransition: isReduced ? null : SORT_TRANSITION,
    shiftTransition: isReduced ? 'none' : `transform ${DURATION}ms ${EASING}`,
  };
}
