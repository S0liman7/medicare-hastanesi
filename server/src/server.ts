import { createApp } from './app';
import { loadEnv } from './config/env';
import { createLogger } from './lib/logger';

const env = loadEnv();
const logger = createLogger(env.LOG_LEVEL);
const app = createApp(env, logger);

// Localhost only in development; in Docker the container network decides who can reach it.
const host = env.NODE_ENV === 'production' ? '0.0.0.0' : 'localhost';

app.listen(env.PORT, host, () => {
  logger.info(`MediCare API listening on http://${host}:${env.PORT}/api/v1`);
});
