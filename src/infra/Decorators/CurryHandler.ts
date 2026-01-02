import { FastifyRequest, FastifyReply } from 'fastify';
import { curry } from './Curry';

/**
 * Curry helper for handler functions
 * Takes a function with use case as first parameter and returns a curried version
 */
export function curryHandler<UseCase extends (...args: any[]) => Promise<any>, RequestType extends FastifyRequest = FastifyRequest>(
  handler: (useCase: UseCase, request: RequestType, reply: FastifyReply) => Promise<any>
): (useCase: UseCase) => (request: RequestType, reply: FastifyReply) => Promise<any> {
  return curry(handler);
}
