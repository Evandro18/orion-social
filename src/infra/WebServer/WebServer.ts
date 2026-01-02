import Fastify, { FastifyInstance } from 'fastify';
import { setupRoutes } from './routes';
import { PostUseCases } from './routes';

export function createWebServer(useCases: PostUseCases): FastifyInstance {
  const app = Fastify({ logger: true });
  setupRoutes(app, useCases);
  return app;
}

export async function startServer(app: FastifyInstance, port: number, host: string = '0.0.0.0'): Promise<void> {
  try {
    await app.listen({ port, host });
    console.log(`Server listening on http://${host}:${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}
