import { TransactionContext } from '../../data/RepositoryInterfaces/IPostRepository';
import { Post, CreatePostInput, UpdatePostInput } from '../../domain/Entities/Post';
import { PostTransformer, PostData } from '../../data/DataTransformers/PostTransformer';
import type { PoolClient } from 'pg';

export async function findAll(ctx: TransactionContext): Promise<Post[]> {
  return ctx.getTransaction(async (client: PoolClient) => {
    const result = await client.query<PostData>(
      'SELECT id, title, content, created_at, updated_at FROM posts ORDER BY created_at DESC'
    );
    return result.rows.map((row: PostData) => PostTransformer.toDomain({
      id: row.id,
      title: row.title,
      content: row.content,
      created_at: row.created_at,
      updated_at: row.updated_at,
    }));
  });
}

export async function findById(ctx: TransactionContext, id: string): Promise<Post | null> {
  return ctx.getTransaction(async (client: PoolClient) => {
    const result = await client.query<PostData>(
      'SELECT id, title, content, created_at, updated_at FROM posts WHERE id = $1',
      [id]
    );
    
    if (result.rows.length === 0) {
      return null;
    }
    
    const row = result.rows[0];
    return PostTransformer.toDomain({
      id: row.id,
      title: row.title,
      content: row.content,
      created_at: row.created_at,
      updated_at: row.updated_at,
    });
  });
}

export async function create(ctx: TransactionContext, input: CreatePostInput): Promise<Post> {
  return ctx.getTransaction(async (client: PoolClient) => {
    const result = await client.query<PostData>(
      `INSERT INTO posts (title, content) 
       VALUES ($1, $2) 
       RETURNING id, title, content, created_at, updated_at`,
      [input.title, input.content]
    );
    
    const row = result.rows[0];
    return PostTransformer.toDomain({
      id: row.id,
      title: row.title,
      content: row.content,
      created_at: row.created_at,
      updated_at: row.updated_at,
    });
  });
}

export async function update(ctx: TransactionContext, id: string, input: UpdatePostInput): Promise<Post | null> {
  return ctx.getTransaction(async (client: PoolClient) => {
    // First check if post exists
    const checkResult = await client.query('SELECT id FROM posts WHERE id = $1', [id]);
    
    if (checkResult.rows.length === 0) {
      return null;
    }

    // Build update query dynamically based on provided fields
    const updates: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;

    if (input.title !== undefined) {
      updates.push(`title = $${paramIndex++}`);
      values.push(input.title);
    }
    
    if (input.content !== undefined) {
      updates.push(`content = $${paramIndex++}`);
      values.push(input.content);
    }

    if (updates.length === 0) {
      // No updates provided, just return existing post
      const result = await client.query<PostData>(
        'SELECT id, title, content, created_at, updated_at FROM posts WHERE id = $1',
        [id]
      );
      const row = result.rows[0];
      return PostTransformer.toDomain({
        id: row.id,
        title: row.title,
        content: row.content,
        created_at: row.created_at,
        updated_at: row.updated_at,
      });
    }

    values.push(id);
    const result = await client.query<PostData>(
      `UPDATE posts 
       SET ${updates.join(', ')} 
       WHERE id = $${paramIndex} 
       RETURNING id, title, content, created_at, updated_at`,
      values
    );
    
    const row = result.rows[0];
    return PostTransformer.toDomain({
      id: row.id,
      title: row.title,
      content: row.content,
      created_at: row.created_at,
      updated_at: row.updated_at,
    });
  });
}

export async function deletePost(ctx: TransactionContext, id: string): Promise<boolean> {
  return ctx.getTransaction(async (client: PoolClient) => {
    const result = await client.query('DELETE FROM posts WHERE id = $1 RETURNING id', [id]);
    return result.rows.length > 0;
  });
}
