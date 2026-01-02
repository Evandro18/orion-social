import { FastifyRequest, FastifyReply } from 'fastify';
import { CreatePostInput } from '../../../domain/Entities/Post';
import { CreatePostUseCase } from '../../../domain/UseCasesImpl/CreatePost';
import { getUserId, getCorrelationId } from '../Utils/RequestUtils';
import { curryHandler } from '../../Decorators/CurryHandler';

export const createPostHandler = curryHandler(
  async (createPost: CreatePostUseCase, request: FastifyRequest<{ Body: CreatePostInput }>, reply: FastifyReply) => {
    try {
      const userId = getUserId(request);
      const correlationId = getCorrelationId(request);
      const input = request.body;
      
      if (!input.title || !input.content) {
        return reply.code(400).send({ error: 'Title and content are required' });
      }

      const post = await createPost(userId, correlationId, input);
      return reply.code(201).send(post);
    } catch (error) {
      return reply.code(500).send({ error: 'Internal server error', msg: (error as Error).message });
    }
  }
);
