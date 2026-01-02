import { Post } from '../Entities/Post';
import { PostRepositoryFunctions } from '../../infra/Factories/PostRepositoryFactory';
import { curryRepository } from '../../infra/Decorators/CurryRepository';
import { logError } from '../../infra/Utils/Logger';

export type GetAllPostsUseCase = (userId: string, correlationId: string) => Promise<Post[]>;

export const createGetAllPosts = curryRepository(
  async (repository: PostRepositoryFunctions, userId: string, correlationId: string) => {
    try {
      return await repository.findAll();
    } catch (error) {
      logError(correlationId, error, { userId, operation: 'getAllPosts' });
      throw error;
    }
  }
);
