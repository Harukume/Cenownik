import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { OfferService } from "./offer.service";

describe.skip("OfferService", () => {
  let service: OfferService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OfferService],
    }).compile();

    service = module.get<OfferService>(OfferService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });
});
