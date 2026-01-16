import request from "supertest";

import type { INestApplication } from "@nestjs/common";
import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { AppModule } from "./../src/app.module";

describe("Scraper & Offers (e2e)", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe("OffersModule", () => {
    it("/offers (GET) - should return an array of offers", () => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      return request(app.getHttpServer())
        .get("/offer")
        .expect(200)
        .expect((resource) => {
          expect(Array.isArray(resource.body)).toBe(true);
        });
    });
  });

  describe("ScraperModule", () => {
    it("/scraper/scrape (GET) - should trigger scraping and return results", async () => {
      // Zwiększamy timeout, bo Puppeteer potrzebuje czasu
      jest.setTimeout(30_000);

      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const response = await request(app.getHttpServer())
        .get("/scraper/scrape")
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
    }, 30_000);
  });
});
