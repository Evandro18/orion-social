import { Post, UpdatePostInput } from '../Entities/Post';
import { PostRepositoryFunctions } from '../../infra/Factories/PostRepositoryFactory';
import { curryRepository } from '../../infra/Decorators/CurryRepository';
import { logError } from '../../infra/Utils/Logger';

export type UpdatePostUseCase = (userId: string, correlationId: string, id: string, input: UpdatePostInput) => Promise<Post | null>;

export const createUpdatePost = curryRepository(
  async (repository: PostRepositoryFunctions, userId: string, correlationId: string, id: string, input: UpdatePostInput) => {
    try {
      return await repository.update(id, input);
    } catch (error) {
      logError(correlationId, error, { userId, postId: id, input, operation: 'updatePost' });
      throw error;
    }
  }
);
