
import { Module } from '@nestjs/common';
import { RedactionTestController } from './test.controller';

@Module({
  controllers: [RedactionTestController],
})
export class LoggingModule {}