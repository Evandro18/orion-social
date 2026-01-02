export function logError(correlationId: string, error: unknown, context?: Record<string, unknown>): void {
  const errorMessage = error instanceof Error ? error.message : String((error as any)?.details ?? error);
  const errorStack = error instanceof Error ? error.stack : undefined;
  
  console.error({
    correlationId,
    error: errorMessage,
    stack: errorStack,
    ...context,
    timestamp: new Date().toISOString(),
  });
}

