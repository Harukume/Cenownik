import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { ScraperController } from "./scraper.controller";
import { ScraperService } from "./scraper.service";

describe.skip("ScraperController", () => {
  let controller: ScraperController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ScraperController],
      providers: [ScraperService],
    }).compile();

    controller = module.get<ScraperController>(ScraperController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
