import {
  closestCenter,
  pointerWithin,
  rectIntersection,
  type CollisionDetection,
  type DragMoveEvent,
} from '@dnd-kit/core';

export const POOL_ID = 'pool';
export const QUEUE_ID = 'queue';

/** First finds the column under the pointer. Inside the queue, it then finds the nearest stop. */
export const detectBoardCollision: CollisionDetection = (args) => {
  const columns = args.droppableContainers.filter(({ id }) => id === POOL_ID || id === QUEUE_ID);
  const columnArgs = { ...args, droppableContainers: columns };
  const underPointer = pointerWithin(columnArgs);
  // Keyboard drags have no pointer, so compare the card's own area.
  const [column] = underPointer.length > 0 ? underPointer : rectIntersection(columnArgs);
  if (column?.id !== QUEUE_ID) return column ? [column] : [];

  const stops = args.droppableContainers.filter(({ id }) => id !== POOL_ID && id !== QUEUE_ID);
  const nearest = closestCenter({ ...args, droppableContainers: stops });
  return nearest.length > 0 ? nearest : [column];
};

/** Where a pool shipment would land in the queue, or null when it is not over the queue. */
export function getInsertPosition(
  { active, over }: Pick<DragMoveEvent, 'active' | 'over'>,
  queueIds: string[]
): number | null {
  if (!over || over.id === POOL_ID) return null;
  if (over.id === QUEUE_ID) return queueIds.length;

  const card = active.rect.current.translated;
  if (!card) return null;
  const isBelowMiddle = card.top + card.height / 2 > over.rect.top + over.rect.height / 2;
  return queueIds.indexOf(String(over.id)) + (isBelowMiddle ? 1 : 0);
}
