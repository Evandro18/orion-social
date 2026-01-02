import { Post, CreatePostInput } from '../../domain/Entities/Post';

export interface PostData {
  id: string;
  title: string;
  content: string;
  created_at: Date | string;
  updated_at: Date | string;
}

export const PostTransformer = {
  toDomain(data: PostData): Post {
    return {
      id: data.id,
      title: data.title,
      content: data.content,
      createdAt: data.created_at instanceof Date ? data.created_at : new Date(data.created_at),
      updatedAt: data.updated_at instanceof Date ? data.updated_at : new Date(data.updated_at),
    };
  },

  toData(post: Post): PostData {
    return {
      id: post.id,
      title: post.title,
      content: post.content,
      created_at: post.createdAt,
      updated_at: post.updatedAt,
    };
  },

  toDataFromInput(input: CreatePostInput, id: string): Omit<PostData, 'updated_at'> {
    return {
      id,
      title: input.title,
      content: input.content,
      created_at: new Date(),
    };
  },
};

