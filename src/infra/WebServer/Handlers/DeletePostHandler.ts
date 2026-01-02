import { FastifyRequest, FastifyReply } from 'fastify';
import { DeletePostUseCase } from '../../../domain/UseCasesImpl/DeletePost';
import { getUserId, getCorrelationId } from '../Utils/RequestUtils';
import { curryHandler } from '../../Decorators/CurryHandler';

export const deletePostHandler = curryHandler(
  async (deletePost: DeletePostUseCase, request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    try {
      const userId = getUserId(request);
      const correlationId = getCorrelationId(request);
      const { id } = request.params;
      const deleted = await deletePost(userId, correlationId, id);
      
      if (!deleted) {
        return reply.code(404).send({ error: 'Post not found' });
      }

      return reply.code(200).send({ message: 'Post deleted successfully' });
    } catch (error) {
      return reply.code(500).send({ error: 'Internal server error' });
    }
  }
);
