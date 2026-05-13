import pino from 'pino';
import pinoPretty from 'pino-pretty';

const transport = pinoPretty({
  colorize: true,
  translateTime: 'SYS:standard',
  ignore: 'pid,hostname',
});

const logger = pino(
  {
    level: process.env.LOG_LEVEL || 'info',
  },
  transport
);

export default logger;
