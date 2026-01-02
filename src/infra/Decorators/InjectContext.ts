import { TransactionContext } from '../../data/RepositoryInterfaces/IPostRepository';
import { TransactionManager } from '../TransactionContext';

// Curry function: takes a function that expects ctx as first param
// Returns a function that injects ctx when called
export function withContext<Args extends any[], Return>(
  fn: (ctx: TransactionContext, ...args: Args) => Promise<Return>,
  transactionManager: TransactionManager
): (...args: Args) => Promise<Return> {
  return (...args: Args) => {
    const ctx = transactionManager.createContext();
    return fn(ctx, ...args);
  };
}
