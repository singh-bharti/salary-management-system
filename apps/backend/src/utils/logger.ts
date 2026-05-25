import pino from 'pino';
import { config } from '@/config';

const isProduction = config.node_env === 'production';

const logger = pino({
  level: config.log_level,
  transport: isProduction
    ? undefined
    : {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname',
        },
      },
});

export default logger;
