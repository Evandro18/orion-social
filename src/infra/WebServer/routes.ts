import { GetAllPostsUseCase } from '../../domain/UseCasesImpl/GetAllPosts';
import { GetPostByIdUseCase } from '../../domain/UseCasesImpl/GetPostById';
import { CreatePostUseCase } from '../../domain/UseCasesImpl/CreatePost';
import { UpdatePostUseCase } from '../../domain/UseCasesImpl/UpdatePost';
import { DeletePostUseCase } from '../../domain/UseCasesImpl/DeletePost';
import { getAllPostsHandler } from './Handlers/GetAllPostsHandler';
import { getPostByIdHandler } from './Handlers/GetPostByIdHandler';
import { createPostHandler } from './Handlers/CreatePostHandler';
import { updatePostHandler } from './Handlers/UpdatePostHandler';
import { deletePostHandler } from './Handlers/DeletePostHandler';
import { FastifyInstance } from 'fastify';

export type PostUseCases = {
  getAllPosts: GetAllPostsUseCase;
  getPostById: GetPostByIdUseCase;
  createPost: CreatePostUseCase;
  updatePost: UpdatePostUseCase;
  deletePost: DeletePostUseCase;
};

export function setupRoutes(app: FastifyInstance, useCases: PostUseCases): void {
  app.get('/posts', getAllPostsHandler(useCases.getAllPosts));
  app.get('/posts/:id', getPostByIdHandler(useCases.getPostById));
  app.post('/posts', createPostHandler(useCases.createPost));
  app.put('/posts/:id', updatePostHandler(useCases.updatePost));
  app.delete('/posts/:id', deletePostHandler(useCases.deletePost));
}