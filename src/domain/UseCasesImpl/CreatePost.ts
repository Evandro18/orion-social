import { Post, CreatePostInput } from '../Entities/Post';
import { PostRepositoryFunctions } from '../../infra/Factories/PostRepositoryFactory';
import { curryRepository } from '../../infra/Decorators/CurryRepository';
import { logError } from '../../infra/Utils/Logger';

export type CreatePostUseCase = (userId: string, correlationId: string, input: CreatePostInput) => Promise<Post>;

export const createCreatePost = curryRepository(
  async (repository: PostRepositoryFunctions, userId: string, correlationId: string, input: CreatePostInput) => {
    try {
      return await repository.create(input);
    } catch (error) {
      logError(correlationId, error, { userId, input, operation: 'createPost' });
      throw error;
    }
  }
);
