import { PostRepositoryFunctions } from '../Factories/PostRepositoryFactory';
import { curry } from './Curry';

/**
 * Curry helper for repository functions
 * Takes a function with repository as first parameter and returns a curried version
 */
export const curryRepository = curry<PostRepositoryFunctions, any[], Promise<any>>;
