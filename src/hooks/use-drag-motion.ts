import useMediaQuery from '@mui/material/useMediaQuery';

const DURATION = 150;
const EASING = 'cubic-bezier(0.2, 0, 0, 1)';

const SORT_TRANSITION = { duration: DURATION, easing: EASING };

/** One timing for every drag, switched off for people who prefer less motion. */
export const useDragMotion = () => {
  const isReduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  return {
    sortTransition: isReduced ? null : SORT_TRANSITION,
    shiftTransition: isReduced ? 'none' : `transform ${DURATION}ms ${EASING}`,
  };
};
