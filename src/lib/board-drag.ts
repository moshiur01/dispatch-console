import {
  closestCenter,
  pointerWithin,
  rectIntersection,
  type CollisionDetection,
  type DragMoveEvent,
  type Modifier,
} from '@dnd-kit/core';

export const POOL_ID = 'pool';
export const QUEUE_ID = 'queue';
export const BOARD_ID = 'board';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/** Stops the dragged card at the edges of the board. */
export const keepInsideBoard: Modifier = ({ transform, draggingNodeRect: card }) => {
  const board = document.getElementById(BOARD_ID)?.getBoundingClientRect();
  if (!board || !card) return transform;
  return {
    ...transform,
    x: clamp(transform.x, board.left - card.left, board.right - card.right),
    y: clamp(transform.y, board.top - card.top, board.bottom - card.bottom),
  };
};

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
export const getInsertPosition = (
  { active, over }: Pick<DragMoveEvent, 'active' | 'over'>,
  queueIds: string[]
): number | null => {
  if (!over || over.id === POOL_ID) return null;
  if (over.id === QUEUE_ID) return queueIds.length;

  const card = active.rect.current.translated;
  if (!card) return null;
  const isBelowMiddle = card.top + card.height / 2 > over.rect.top + over.rect.height / 2;
  return queueIds.indexOf(String(over.id)) + (isBelowMiddle ? 1 : 0);
};

/** Space between two cards, in pixels. */
export const CARD_GAP = 8;

export interface DropPreview {
  column: typeof POOL_ID | typeof QUEUE_ID;
  position: number;
  /** Height of the dragged card. */
  height: number;
}

/** Describes a move to the other column. Null while the card is over its own column. */
export const getDropPreview = (
  event: Pick<DragMoveEvent, 'active' | 'over'>,
  poolIds: string[],
  queueIds: string[]
): DropPreview | null => {
  const activeId = String(event.active.id);
  const height = event.active.rect.current.initial?.height ?? 0;

  if (poolIds.includes(activeId)) {
    const position = getInsertPosition(event, queueIds);
    return position === null ? null : { column: QUEUE_ID, position, height };
  }
  if (event.over?.id !== POOL_ID) return null;
  // The pool is always sorted by tracking ID.
  const next = poolIds.findIndex((id) => id > activeId);
  return { column: POOL_ID, position: next === -1 ? poolIds.length : next, height };
};

/**
 * How far a card moves to open the slot in the target column, or to close the space that the
 * dragged card leaves in its own column. The drop then changes the layout to the same positions.
 */
export const getCardShift = (
  preview: DropPreview | null,
  column: DropPreview['column'],
  index: number,
  activeIndex: number
): number => {
  if (!preview) return 0;
  const distance = preview.height + CARD_GAP;
  if (preview.column === column) return index >= preview.position ? distance : 0;
  return index > activeIndex ? -distance : 0;
};
