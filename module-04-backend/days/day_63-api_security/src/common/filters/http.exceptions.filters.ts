
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status = exception.getStatus();

    if (status === 429) {
      response.setHeader('Retry-After', '60');
    }

    response.status(status).json({
      statusCode: status,
      message: exception.message,
      requestId: request.id,
    });
  }
}