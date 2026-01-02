import { createCreatePost } from '../../domain/UseCasesImpl/CreatePost';
import { createDeletePost } from '../../domain/UseCasesImpl/DeletePost';
import { createGetAllPosts } from '../../domain/UseCasesImpl/GetAllPosts';
import { createGetPostById } from '../../domain/UseCasesImpl/GetPostById';
import { createUpdatePost } from '../../domain/UseCasesImpl/UpdatePost';
import { PostUseCases } from '../../infra/WebServer/routes';
import { PostRepositoryFunctions } from './PostRepositoryFactory';

export function createPostUseCases(repository: PostRepositoryFunctions): PostUseCases {
  return {
    getAllPosts: createGetAllPosts(repository),
    getPostById: createGetPostById(repository),
    createPost: createCreatePost(repository),
    updatePost: createUpdatePost(repository),
    deletePost: createDeletePost(repository),
  };
}

