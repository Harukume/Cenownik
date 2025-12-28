import type { CreateOfferDto } from "src/offer/dto/create-offer.dto";

export class CreateUserDto {
  email!: string;

  offers?: CreateOfferDto[];
}
