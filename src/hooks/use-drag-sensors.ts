import { KeyboardSensor, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';

export const useDragSensors = () => {
  return useSensors(
    // A small distance keeps clicks on the buttons inside a card working.
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    // A long press starts a drag, so a swipe still scrolls the page.
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );
};
