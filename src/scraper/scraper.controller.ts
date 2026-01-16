import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

import { ScraperService } from "./scraper.service";

@ApiTags("Scraper")
@Controller("scraper")
export class ScraperController {
  constructor(private readonly scraperService: ScraperService) {}

  @Get("scrape")
  @ApiOperation({
    summary: "Manually trigger the scraping process",
    description:
      "Starts scanning all saved offer links for current prices. Note: This process may take some time depending on the number of links.",
  })
  @ApiResponse({
    status: 200,
    description:
      "Scraping completed successfully. Returns the list of products found.",
    type: [Object],
  })
  @ApiResponse({
    status: 503,
    description: "Scraping is already in progress. Please try again later.",
  })
  async scrapeOffers() {
    return this.scraperService.scrapeAllOffers();
  }
}
