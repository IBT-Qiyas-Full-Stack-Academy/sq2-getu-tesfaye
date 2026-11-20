
import 'dotenv/config';

export const loggingConfig = {
  pinoHttp: {
    level: process.env.LOG_LEVEL || 'info',

    transport:
      process.env.NODE_ENV === 'development'
        ? {
            target: 'pino-pretty',
            options: {
              colorize: true,
              singleLine: true,
              translateTime: 'SYS:standard',
            },
          }
        : undefined,

    redact: {
      paths: [
        'req.headers.authorization',
        'req.headers.x-api-key',
        'req.body.phone',

        // Protect matching fields in structured log objects too
        'authorization',
        'x-api-key',
        'phone',
        '*.phone',
      ],
      censor: '[REDACTED]',
    },
  },
};