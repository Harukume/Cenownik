import puppeteer from "puppeteer";

import { Injectable } from "@nestjs/common";

@Injectable()
export class ScraperService {
  async searchProducts() {
    const browser = await puppeteer.launch({
      args: ["--no-sandbox"],
      headless: true,
    });

    const page = await browser.newPage();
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

    const url =
      "https://www.mediaexpert.pl/komputery-i-tablety/podzespoly-komputerowe/pamieci-ram/pamiec-ram-patriot-viper-venom-32gb-2x16gb-6000mhz-1";

    await page.goto(url, { waitUntil: "networkidle2" });

    await page.waitForSelector("h1.name.is-title");
    await page.waitForSelector(".main-price");

    const product = await page.evaluate(() => {
      const title = document
        .querySelector("h1.name.is-title")
        ?.textContent.trim();

      const whole = document.querySelector(".main-price .whole")?.textContent;
      const cents = document.querySelector(".main-price .cents")?.textContent;
      const currency = document.querySelector(
        ".main-price .currency",
      )?.textContent;

      if (title == null || whole == null || cents == null || currency == null) {
        return null;
      }

      const price = `${whole.replaceAll(/\s/g, "")}.${cents} ${currency}`;

      return { title, price };
    });

    await browser.close();
    return product;
  }
}
