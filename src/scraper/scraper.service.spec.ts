import * as puppeteer from "puppeteer";

import { ConfigService } from "@nestjs/config";
import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { EmailService } from "../email/email.service";
import { OfferService } from "../offer/offer.service";
import { ScraperService } from "./scraper.service";

// Mockujemy całą bibliotekę puppeteer
jest.mock("puppeteer");

describe("ScraperService", () => {
  let service: ScraperService;
  let emailService: EmailService;

  const mockOfferService = {
    findAll: jest.fn(),
  };

  const mockEmailService = {
    sendPriceAlert: jest.fn().mockResolvedValue(true),
  };

  const mockConfigService = {
    get: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ScraperService,
        { provide: OfferService, useValue: mockOfferService },
        { provide: EmailService, useValue: mockEmailService },
        { provide: ConfigService, useValue: mockConfigService },
      ],
    }).compile();

    service = module.get<ScraperService>(ScraperService);
    emailService = module.get<EmailService>(EmailService);

    (puppeteer.launch as jest.Mock).mockResolvedValue({
      newPage: jest.fn(),
      close: jest.fn(),
    });
  });

  it("should send email alert when price is below threshold", async () => {
    const mockOffers = [
      {
        id: 1,
        link: "http://test.pl",
        priceThreshold: 100,
        users: { email: "client@test.com" },
      },
    ];
    mockOfferService.findAll.mockResolvedValue(mockOffers);

    jest.spyOn(service, "scrapePage").mockResolvedValue({
      title: "Test Product",
      price: "90.00 PLN",
    });

    await service.scrapeAllOffers();

    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(emailService.sendPriceAlert).toHaveBeenCalledWith(
      "client@test.com",
      "Test Product",
      "90.00 PLN",
    );
  });
});
