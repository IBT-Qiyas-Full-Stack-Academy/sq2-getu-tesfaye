import { Module } from '@nestjs/common';
import { ReasturantsController } from './reasturants.controller';
import { ReasturantsService } from './reasturants.service';

@Module({
  controllers: [ReasturantsController],
  providers: [ReasturantsService]
})
export class ReasturantsModule {}
