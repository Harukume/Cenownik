import { ApiProperty } from "@nestjs/swagger";

export class CreateOfferDto {
  @ApiProperty({
    description: "The display name of the product being tracked",
    example: "Patriot Viper Venom 32GB RAM",
  })
  name!: string;

  @ApiProperty({
    description:
      "The full URL link to the product page (e.g., MediaExpert, Allegro)",
    example:
      "https://www.mediaexpert.pl/komputery-i-tablety/podzespoly-komputerowe/pamieci-ram/pamiec-ram-patriot-viper-venom-32gb-2x16gb-6000mhz-1",
  })
  link!: string;

  @ApiProperty({
    description:
      "The target price threshold. You will be notified when the price drops below this value.",
    example: 499.99,
  })
  priceThreshold!: number;

  @ApiProperty({
    description: "The unique identifier of the user who owns this offer",
    example: 1,
  })
  userId!: number;
}
