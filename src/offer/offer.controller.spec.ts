import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { OfferController } from "./offer.controller";
import { OfferService } from "./offer.service";

describe.skip("OfferController", () => {
  let controller: OfferController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OfferController],
      providers: [OfferService],
    }).compile();

    controller = module.get<OfferController>(OfferController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
