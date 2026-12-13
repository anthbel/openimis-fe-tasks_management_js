import { describe, expect, it } from 'vitest';
import { executorLabel, filterExecutors } from './executorOptions';

const named = { id: '1', username: 'jdoe', lastName: 'Doe' };
const service = { id: '2', username: 'rsu_service', lastName: null };

describe('executorLabel', () => {
  it('joins username and last name', () => {
    expect(executorLabel(named)).toBe('jdoe Doe');
  });
  it('shows only the username when the last name is null or missing', () => {
    expect(executorLabel(service)).toBe('rsu_service');
    expect(executorLabel({ id: '3', username: 'x' })).toBe('x');
  });
  it('returns an empty label for an empty user', () => {
    expect(executorLabel(null)).toBe('');
  });
});

describe('filterExecutors', () => {
  const users = [named, service, { ...named }];
  it('does not throw on users without a last name and matches their username', () => {
    expect(filterExecutors(users, 'SERVICE')).toEqual([service]);
  });
  it('matches the last name case-insensitively and removes duplicate ids', () => {
    expect(filterExecutors(users, 'doe')).toEqual([named]);
  });
  it('lists everyone for an empty input', () => {
    expect(filterExecutors(users, '')).toHaveLength(2);
  });
});
