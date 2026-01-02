import type { PoolClient } from 'pg';

export interface TransactionContext {
  getTransaction: <T>(fn: (client: PoolClient) => Promise<T>) => Promise<T>;
  client: PoolClient;
}
