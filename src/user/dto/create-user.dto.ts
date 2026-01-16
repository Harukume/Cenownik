import { CreateOfferDto } from "src/offer/dto/create-offer.dto";

import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
  @ApiProperty({
    description: "The unique email address of the user",
    example: "alex.smith@example.com",
  })
  email!: string;

  @ApiProperty({
    description:
      "A list of initial offers to be created and linked to this user",
    type: [CreateOfferDto],
    required: false,
  })
  offers?: CreateOfferDto[];
}
