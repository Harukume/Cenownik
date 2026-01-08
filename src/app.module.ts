import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { OfferModule } from "./offer/offer.module";
import { PrismaService } from "./prisma/prisma.service";
import { ScraperModule } from "./scraper/scraper.module";
import { UserModule } from "./user/user.module";

@Module({
  imports: [UserModule, OfferModule, ConfigModule.forRoot(), ScraperModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
