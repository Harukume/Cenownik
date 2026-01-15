import { OfferModule } from "src/offer/offer.module";

import { Module } from "@nestjs/common";

import { ScraperController } from "./scraper.controller";
import { ScraperService } from "./scraper.service";

@Module({
  controllers: [ScraperController],
  providers: [ScraperService],
  imports: [OfferModule],
})
export class ScraperModule {}
