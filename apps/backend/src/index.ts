import 'dotenv/config';
import { createServer } from 'http';
import app from './app';
import { initSocket } from './socket';
import { logger } from './lib/logger';
import { connectRedis } from './lib/redis';
import { prisma } from './lib/prisma';

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  await connectRedis();

  const httpServer = createServer(app);
  initSocket(httpServer);

  httpServer.listen(PORT, () => {
    logger.info(`Bricks API running on port ${PORT} [${process.env.NODE_ENV}]`);
  });

  process.on('SIGTERM', async () => {
    logger.info('SIGTERM received, shutting down gracefully');
    await prisma.$disconnect();
    process.exit(0);
  });
}

bootstrap().catch((err) => {
  logger.error('Failed to start server', err);
  process.exit(1);
});
