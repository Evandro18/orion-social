import { FastifyRequest, FastifyReply } from 'fastify';
import { GetAllPostsUseCase } from '../../../domain/UseCasesImpl/GetAllPosts';
import { getUserId, getCorrelationId } from '../Utils/RequestUtils';
import { curryHandler } from '../../Decorators/CurryHandler';

export const getAllPostsHandler = curryHandler(
  async (getAllPosts: GetAllPostsUseCase, request: FastifyRequest, reply: FastifyReply) => {
    try {
      const userId = getUserId(request);
      const correlationId = getCorrelationId(request);
      const posts = await getAllPosts(userId, correlationId);
      return reply.code(200).send(posts);
    } catch (error) {
      return reply.code(500).send({ error: 'Internal server error', msg: (error as Error).message });
    }
  }
);
