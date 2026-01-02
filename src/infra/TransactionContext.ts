import { TransactionContext } from '../data/RepositoryInterfaces/IPostRepository';
import { getPostgresPool, getTransactionClient, commitTransaction, rollbackTransaction } from './Database/PostgresClient';
import type { PoolClient } from 'pg';

export type TransactionManager = {
  getTransaction: <T>(fn: (client: PoolClient) => Promise<T>) => Promise<T>;
  createContext: () => TransactionContext;
};

export function createTransactionManager(): TransactionManager {
  const pool = getPostgresPool();

  async function getTransaction<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
    const client = await getTransactionClient(pool);
    
    try {
      const result = await fn(client);
      await commitTransaction(client);
      return result;
    } catch (error) {
      await rollbackTransaction(client);
      throw error;
    }
  }

  function createContext(): TransactionContext {
    return {
      client: {} as PoolClient, // Will be set by getTransaction
      getTransaction: <T>(fn: (client: PoolClient) => Promise<T>): Promise<T> => {
        return getTransaction(fn);
      },
    };
  }

  return {
    getTransaction,
    createContext,
  };
}
