import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from "@nestjs/swagger";

import { CreateOfferDto } from "./dto/create-offer.dto";
import { UpdateOfferDto } from "./dto/update-offer.dto";
import { OfferService } from "./offer.service";

@ApiTags("Offers")
@Controller("offer")
export class OfferController {
  constructor(private readonly offerService: OfferService) {}

  @Post()
  @ApiOperation({ summary: "Create a new price tracking offer" })
  @ApiResponse({
    status: 201,
    description: "The offer has been successfully created.",
  })
  @ApiResponse({ status: 400, description: "Invalid input data." })
  async create(@Body() createOfferDto: CreateOfferDto) {
    return this.offerService.create(createOfferDto);
  }

  @Get()
  @ApiOperation({ summary: "Get all active offers" })
  @ApiResponse({ status: 200, description: "Returns an array of all offers." })
  async findAll() {
    return this.offerService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a specific offer by ID" })
  @ApiParam({ name: "id", description: "The unique ID of the offer" })
  @ApiResponse({ status: 200, description: "Returns the offer details." })
  @ApiResponse({ status: 404, description: "Offer not found." })
  async findOne(@Param("id") id: string) {
    return this.offerService.findOne(+id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update an existing offer" })
  @ApiParam({ name: "id", description: "The unique ID of the offer to update" })
  @ApiResponse({
    status: 200,
    description: "The offer has been successfully updated.",
  })
  async update(
    @Param("id") id: string,
    @Body() updateOfferDto: UpdateOfferDto,
  ) {
    return this.offerService.update(+id, updateOfferDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete an offer" })
  @ApiParam({ name: "id", description: "The unique ID of the offer to remove" })
  @ApiResponse({
    status: 200,
    description: "The offer has been successfully removed.",
  })
  async remove(@Param("id") id: string) {
    return this.offerService.remove(+id);
  }
}
