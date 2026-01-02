import { Post } from '../Entities/Post';
import { PostRepositoryFunctions } from '../../infra/Factories/PostRepositoryFactory';
import { curryRepository } from '../../infra/Decorators/CurryRepository';
import { logError } from '../../infra/Utils/Logger';

export type GetPostByIdUseCase = (userId: string, correlationId: string, id: string) => Promise<Post | null>;

export const createGetPostById = curryRepository(
  async (repository: PostRepositoryFunctions, userId: string, correlationId: string, id: string) => {
    try {
      return await repository.findById(id);
    } catch (error) {
      logError(correlationId, error, { userId, postId: id, operation: 'getPostById' });
      throw error;
    }
  }
);
