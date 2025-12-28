import * as cheerio from "cheerio";

import { Injectable } from "@nestjs/common";

@Injectable()
export class ScraperService {
  async scrape() {
    const link =
      "https://www.mediaexpert.pl/komputery-i-tablety/tablety-i-e-booki/tablety/tablet-lenovo-idea-tab-tb336fu-11-8-256-gb-wi-fi-niebieski";

    // header = {
    //     "authority": "www.google.com",
    //     "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
    //     "accept-language": "en-US,en;q=0.9",
    //     "cache-control": "max-age=0",
    //     "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36",
    // }
    // try {
    // // const response = await fetch(link, {method: 'POST'});
    // const request = new Request(link);
    // let response;

    // fetch(request)
    // .then((response) => {
    //     if (response.status !== 200) {
    //     throw new Error("Something went wrong on API server!");
    //     }
    //     return response.json();
    // })
    // .then((response) => {
    //     console.debug(response);
    //     // …
    // })
    // .catch((error) => {
    //     console.error(error);
    // });      throw new Error(`HTTP error! status: ${response.status}`);
  }
}
