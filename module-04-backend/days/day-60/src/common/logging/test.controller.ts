
import {
  Controller,
  Post,
  Headers,
  Body,
  NotFoundException,
} from '@nestjs/common';

import { PinoLogger } from 'nestjs-pino';

@Controller('logging')
export class RedactionTestController {
  constructor(private readonly logger: PinoLogger) {
    this.logger.setContext(RedactionTestController.name);
  }

  @Post('redaction-test')
  testRedaction(
    @Headers('authorization') authorization: string,
    @Headers('x-api-key') apiKey: string,
    @Body() body: { phone: string },
  ) {
    if (process.env.NODE_ENV !== 'development') {
      throw new NotFoundException();
    }

    this.logger.info(
      {
        authorization,
        'x-api-key': apiKey,
        phone: body.phone,
      },
      'Testing sensitive information redaction',
    );

    return {
      message: 'Redaction test completed. Check the application logs.',
    };
  }
}