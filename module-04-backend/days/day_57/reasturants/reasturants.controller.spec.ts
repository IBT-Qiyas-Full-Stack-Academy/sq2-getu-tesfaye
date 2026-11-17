import { Test, TestingModule } from '@nestjs/testing';
import { ReasturantsController } from './reasturants.controller';

describe('ReasturantsController', () => {
  let controller: ReasturantsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReasturantsController],
    }).compile();

    controller = module.get<ReasturantsController>(ReasturantsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
