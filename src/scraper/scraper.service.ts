import puppeteer, { Browser } from "puppeteer";

import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Cron, CronExpression } from "@nestjs/schedule";

import { EmailService } from "../email/email.service";
import { OfferService } from "../offer/offer.service";

export interface ScrapedProduct {
  id: number;
  title: string;
  price: string;
}

@Injectable()
export class ScraperService {
  private readonly logger = new Logger(ScraperService.name);

  constructor(
    private readonly offerService: OfferService,
    private readonly emailService: EmailService,
    private readonly configService: ConfigService,
  ) {}
  private isScraping = false;

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async handleCron() {
    if (this.isScraping) {
      this.logger.warn("Scraping is already in progress. Skipping this cycle.");
      return;
    }

    this.isScraping = true;
    this.logger.log("Starting scheduled cron scanning...");

    try {
      await this.scrapeAllOffers();
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/restrict-template-expressions, @typescript-eslint/no-unsafe-member-access
      this.logger.error(`Error during scanning: ${error.message}`);
    } finally {
      this.isScraping = false;
      this.logger.log("Cron scanning finished.");
    }
  }

  async scrapeAllOffers() {
    const offers = await this.offerService.findAll();
    const results: ScrapedProduct[] = [];

    const browser = await puppeteer.launch({
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
      headless: true,
    });

    try {
      for (const offer of offers) {
        this.logger.log(`Scanning ${offer.link}`);
        const url = offer.link;

        const data = await this.scrapePage(browser, url);

        if (data == null) {
          continue;
        }
        const numericPrice = Number.parseFloat(data.price);
        this.logger.log(`Numeric Price: ${String(numericPrice)}`);
        this.logger.log(`Threshold: ${String(offer.priceThreshold)}`);

        if (numericPrice <= offer.priceThreshold) {
          this.logger.log("Attention! The price reached threshold");
          const targetEmail = offer.users.email;
          await this.emailService.sendPriceAlert(
            targetEmail,
            data.title,
            data.price,
          );
        }
        results.push({ id: offer.id, ...data });
      }
    } catch {
      this.logger.error(`Error`);
      return null;
    } finally {
      await browser.close();
    }

    return results;
  }

  async scrapePage(browser: Browser, url: string) {
    // const browser = await puppeteer.launch({
    //   args: ["--no-sandbox"],
    //   headless: true,
    // });

    const page = await browser.newPage();
    try {
      await page.setUserAgent({
        userAgent:
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) " +
          "AppleWebKit/537.36 (KHTML, like Gecko) " +
          "Chrome/120.0.0.0 Safari/537.36",

        userAgentMetadata: {
          brands: [
            { brand: "Chromium", version: "120" },
            { brand: "Google Chrome", version: "120" },
            { brand: "Not:A-Brand", version: "99" },
          ],
          fullVersion: "120.0.0.0",
          platform: "Windows",
          platformVersion: "10.0.0",
          architecture: "x86",
          model: "",
          mobile: false,
        },

        platform: "Win32",
      });

      // const url =
      //   "https://www.mediaexpert.pl/komputery-i-tablety/podzespoly-komputerowe/pamieci-ram/pamiec-ram-patriot-viper-venom-32gb-2x16gb-6000mhz-1";

      await page.goto(url, {
        waitUntil: "networkidle2",
        timeout: 60_000,
      });

      await page.waitForSelector("h1.name.is-title");
      await page.waitForSelector(".main-price");

      return await page.evaluate(() => {
        const title = document
          .querySelector("h1.name.is-title")
          ?.textContent.trim();

        const whole = document.querySelector(".main-price .whole")?.textContent;
        const cents = document.querySelector(".main-price .cents")?.textContent;
        const currency = document.querySelector(
          ".main-price .currency",
        )?.textContent;

        if (
          title == null ||
          whole == null ||
          cents == null ||
          currency == null
        ) {
          return null;
        }

        const price = `${whole.replaceAll(/\s/g, "")}.${cents} ${currency}`;

        return { title, price };
      });
    } catch (error: unknown) {
      // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
      this.logger.error(`Error with ${url}: ${error}`);
      return null;
    } finally {
      await page.close();
    }
  }
}
