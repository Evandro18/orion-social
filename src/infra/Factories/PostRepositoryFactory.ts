import { TransactionManager } from '../TransactionContext';
import * as postRepository from '../Repositories/PostRepository';
import { withContext } from '../Decorators/InjectContext';
import { Post, CreatePostInput, UpdatePostInput } from '../../domain/Entities/Post';

export type PostRepositoryFunctions = {
  findAll: () => Promise<Post[]>;
  findById: (id: string) => Promise<Post | null>;
  create: (input: CreatePostInput) => Promise<Post>;
  update: (id: string, input: UpdatePostInput) => Promise<Post | null>;
  delete: (id: string) => Promise<boolean>;
};

export function createPostRepository(transactionManager: TransactionManager): PostRepositoryFunctions {
  return {
    findAll: withContext(postRepository.findAll, transactionManager),
    findById: withContext(postRepository.findById, transactionManager),
    create: withContext(postRepository.create, transactionManager),
    update: withContext(postRepository.update, transactionManager),
    delete: withContext(postRepository.deletePost, transactionManager),
  };
}

