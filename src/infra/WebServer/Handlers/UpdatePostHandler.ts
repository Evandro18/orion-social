import { FastifyRequest, FastifyReply } from 'fastify';
import { UpdatePostInput } from '../../../domain/Entities/Post';
import { UpdatePostUseCase } from '../../../domain/UseCasesImpl/UpdatePost';
import { getUserId, getCorrelationId } from '../Utils/RequestUtils';
import { curryHandler } from '../../Decorators/CurryHandler';

export const updatePostHandler = curryHandler(
  async (updatePost: UpdatePostUseCase, request: FastifyRequest<{ Params: { id: string }; Body: UpdatePostInput }>, reply: FastifyReply) => {
    try {
      const userId = getUserId(request);
      const correlationId = getCorrelationId(request);
      const { id } = request.params;
      const input = request.body;

      const post = await updatePost(userId, correlationId, id, input);
      
      if (!post) {
        return reply.code(404).send({ error: 'Post not found' });
      }

      return reply.code(200).send(post);
    } catch (error) {
      return reply.code(500).send({ error: 'Internal server error' });
    }
  }
);
