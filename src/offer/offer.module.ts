import { Module } from "@nestjs/common";

import { PrismaModule } from "../prisma/prisma.module";
import { OfferController } from "./offer.controller";
import { OfferService } from "./offer.service";

@Module({
  controllers: [OfferController],
  providers: [OfferService],
  imports: [PrismaModule],
  exports: [OfferService],
})
export class OfferModule {}
