import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { ScraperController } from "./scraper.controller";
import { ScraperService } from "./scraper.service";

describe("ScraperController", () => {
  let controller: ScraperController;
  let service: ScraperService;

  const mockScraperService = {
    scrapeAllOffers: jest
      .fn()
      .mockResolvedValue([{ id: 1, title: "Test", price: "100" }]),
    // handleCron: jest.fn().mockResolvedValue(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ScraperController],
      providers: [
        {
          provide: ScraperService,
          useValue: mockScraperService,
        },
      ],
    }).compile();

    controller = module.get<ScraperController>(ScraperController);
    service = module.get<ScraperService>(ScraperService);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  it("should trigger manual scraping", async () => {
    const result = await controller.scrapeOffers();

    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(service.scrapeAllOffers).toHaveBeenCalled();
    expect(result).toBeDefined();
  });
});
