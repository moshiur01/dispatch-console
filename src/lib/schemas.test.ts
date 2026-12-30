import { describe, expect, it } from 'vitest';
import { failureNoteSchema, loginSchema, NOTE_MAX_LENGTH } from './schemas';

const getMessages = (input: unknown) =>
  loginSchema.safeParse(input).error?.issues.map(({ message }) => message);

describe('loginSchema', () => {
  it('asks for both fields, with one message each', () => {
    expect(getMessages({ email: '  ', password: '' })).toEqual([
      'Enter your email',
      'Enter your password',
    ]);
  });

  it('rejects a wrong email', () => {
    expect(getMessages({ email: 'wrong', password: 'x' })).toEqual([
      'Enter a valid email, like name@company.com',
    ]);
  });

  it('trims the email but not the password', () => {
    expect(loginSchema.parse({ email: ' admin@dispatch.demo ', password: ' x ' })).toEqual({
      email: 'admin@dispatch.demo',
      password: ' x ',
    });
  });
});

it('needs a failure note within the limit', () => {
  expect(failureNoteSchema.safeParse('   ').success).toBe(false);
  expect(failureNoteSchema.safeParse('a'.repeat(NOTE_MAX_LENGTH + 1)).success).toBe(false);
  expect(failureNoteSchema.parse(' Customer unavailable ')).toBe('Customer unavailable');
});
