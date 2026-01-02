import { Post, CreatePostInput, UpdatePostInput } from '../Entities/Post';

export interface IPostUseCases {
  getAllPosts(): Promise<Post[]>;
  getPostById(id: string): Promise<Post | null>;
  createPost(input: CreatePostInput): Promise<Post>;
  updatePost(id: string, input: UpdatePostInput): Promise<Post | null>;
  deletePost(id: string): Promise<boolean>;
}

