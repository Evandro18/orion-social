import { FastifyRequest, FastifyReply } from 'fastify';
import { GetPostByIdUseCase } from '../../../domain/UseCasesImpl/GetPostById';
import { getUserId, getCorrelationId } from '../Utils/RequestUtils';
import { curryHandler } from '../../Decorators/CurryHandler';

export const getPostByIdHandler = curryHandler(
  async (getPostById: GetPostByIdUseCase, request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    try {
      const userId = getUserId(request);
      const correlationId = getCorrelationId(request);
      const { id } = request.params;
      const post = await getPostById(userId, correlationId, id);
      
      if (!post) {
        return reply.code(404).send({ error: 'Post not found' });
      }
      
      return reply.code(200).send(post);
    } catch (error) {
      return reply.code(500).send({ error: 'Internal server error' });
    }
  }
);
