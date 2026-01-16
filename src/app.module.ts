import { MailerModule } from "@nestjs-modules/mailer";

import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { ScheduleModule } from "@nestjs/schedule";

import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { EmailModule } from "./email/email.module";
import { EmailService } from "./email/email.service";
import { OfferModule } from "./offer/offer.module";
import { PrismaService } from "./prisma/prisma.service";
import { ScraperModule } from "./scraper/scraper.module";
import { UserModule } from "./user/user.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UserModule,
    OfferModule,
    ScraperModule,
    ScheduleModule.forRoot(),
    MailerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        transport: {
          host: config.get("EMAIL_HOST"),
          port: config.get<number>("EMAIL_PORT"),
          ignoreTLS: true,
          secure: false,
          auth:
            config.get("EMAIL_PASSWORD") === "null"
              ? undefined
              : {
                  user: config.get("EMAIL_USER"),
                  pass: config.get("EMAIL_PASSWORD"),
                },
        },
        defaults: {
          from: '"Scraper Test" <test@example.com>',
        },
      }),
    }),
    EmailModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService, EmailService],
})
export class AppModule {}
