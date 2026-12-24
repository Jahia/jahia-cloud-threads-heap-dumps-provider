/* Minimal @apollo/client mock. Tests override useQuery/useMutation per case. */
import {vi} from 'vitest';

export const gql = (...args) => args;

export const useQuery = vi.fn(() => ({data: undefined, loading: false}));

export const useMutation = vi.fn(() => [vi.fn(() => Promise.resolve({data: {}})), {loading: false}]);
