
import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(request: Request, response: Response, next: NextFunction) {
    const requestId = randomUUID();
    const startTime = Date.now();

    request.headers['x-request-id'] = requestId;
    response.setHeader('x-request-id', requestId);

    response.on('finish', () => {
      const time = Date.now() - startTime;
      this.logger.log(
        `${requestId} ${request.method} ${request.originalUrl} ${response.statusCode} ${time}ms`,
      );
    });

    next();
  }
}