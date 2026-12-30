import type { DragMoveEvent } from '@dnd-kit/core';
import { expect, it } from 'vitest';
import { getInsertPosition, POOL_ID, QUEUE_ID } from './board-drag';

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
