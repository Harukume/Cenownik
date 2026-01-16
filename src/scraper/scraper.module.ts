import { Module } from "@nestjs/common";

import { EmailModule } from "../email/email.module";
import { OfferModule } from "../offer/offer.module";
import { ScraperController } from "./scraper.controller";
import { ScraperService } from "./scraper.service";

@Module({
  controllers: [ScraperController],
  providers: [ScraperService],
  imports: [OfferModule, EmailModule],
})
export class ScraperModule {}
