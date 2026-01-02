import { FastifyRequest } from 'fastify';
import { randomUUID } from 'crypto';

export function getUserId(request: FastifyRequest): string {
  return (request.headers['x-user-id'] as string) || 
         (request.headers['user-id'] as string) || 
         'anonymous';
}

export function getCorrelationId(request: FastifyRequest): string {
  return (request.headers['x-correlation-id'] as string) || 
         (request.headers['correlation-id'] as string) || 
         randomUUID();
}

