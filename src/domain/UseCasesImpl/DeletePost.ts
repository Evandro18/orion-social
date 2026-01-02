import { PostRepositoryFunctions } from '../../infra/Factories/PostRepositoryFactory';
import { curryRepository } from '../../infra/Decorators/CurryRepository';
import { logError } from '../../infra/Utils/Logger';

export type DeletePostUseCase = (userId: string, correlationId: string, id: string) => Promise<boolean>;

export const createDeletePost = curryRepository(
  async (repository: PostRepositoryFunctions, userId: string, correlationId: string, id: string) => {
    try {
      return await repository.delete(id);
    } catch (error) {
      logError(correlationId, error, { userId, postId: id, operation: 'deletePost' });
      throw error;
    }
  }
);
