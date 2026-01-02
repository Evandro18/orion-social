import { createTransactionManager } from './infra/TransactionContext';
import { createPostRepository } from './infra/Factories/PostRepositoryFactory';
import { createPostUseCases } from './infra/Factories/UseCaseFactory';
import { createWebServer, startServer } from './infra/WebServer/WebServer';

async function bootstrap(): Promise<void> {
  // Initialize transaction manager
  const transactionManager = createTransactionManager();

  // Create repository
  const repository = createPostRepository(transactionManager);

  // Create use cases
  const useCases = createPostUseCases(repository);

  const app = createWebServer(useCases);
  const port = parseInt(process.env.PORT || '3000', 10);
  
  await startServer(app, port);

  // Graceful shutdown
  process.on('SIGTERM', async () => {
    console.log('SIGTERM received, shutting down gracefully');
    await app.close();
    process.exit(0);
  });

  process.on('SIGINT', async () => {
    console.log('SIGINT received, shutting down gracefully');
    await app.close();
    process.exit(0);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start application:', error);
  process.exit(1);
});
