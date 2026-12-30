import type { DragMoveEvent } from '@dnd-kit/core';
import { expect, it } from 'vitest';
import { getCardShift, getDropPreview, getInsertPosition, POOL_ID, QUEUE_ID } from './board-drag';

const rect = (top: number) => ({
  top,
  height: 50,
  left: 0,
  width: 100,
  right: 100,
  bottom: top + 50,
});

const move = (cardTop: number, overId: string | null) =>
  ({
    active: { rect: { current: { initial: null, translated: rect(cardTop) } } },
    over: overId && { id: overId, rect: rect(100) },
  }) as unknown as DragMoveEvent;

const queue = ['A', 'B', 'C'];

it('inserts before or after the nearest stop', () => {
  expect(getInsertPosition(move(90, 'B'), queue)).toBe(1);
  expect(getInsertPosition(move(110, 'B'), queue)).toBe(2);
});

it('adds to the end of an empty queue', () => {
  expect(getInsertPosition(move(0, QUEUE_ID), [])).toBe(0);
});

it('does nothing outside the queue', () => {
  expect(getInsertPosition(move(0, POOL_ID), queue)).toBeNull();
  expect(getInsertPosition(move(0, null), queue)).toBeNull();
});

it('opens a slot in the target column and closes the space in the old one', () => {
  const preview = { column: QUEUE_ID, position: 1, height: 50 } as const;
  expect([0, 1, 2].map((i) => getCardShift(preview, QUEUE_ID, i, -1))).toEqual([0, 58, 58]);
  expect([0, 1, 2].map((i) => getCardShift(preview, POOL_ID, i, 1))).toEqual([0, 0, -58]);
  expect(getCardShift(null, QUEUE_ID, 0, 0)).toBe(0);
});

it('returns a queue stop to its sorted place in the pool', () => {
  const event = (id: string, overId: string) => {
    const base = move(0, overId);
    return { ...base, active: { ...base.active, id } } as DragMoveEvent;
  };
  expect(getDropPreview(event('B', POOL_ID), ['A', 'C'], ['B'])).toMatchObject({ position: 1 });
  expect(getDropPreview(event('D', POOL_ID), ['A', 'C'], ['D'])).toMatchObject({ position: 2 });
  expect(getDropPreview(event('B', 'E'), ['A'], ['B', 'E'])).toBeNull();
});
