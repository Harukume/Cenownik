import { PrismaService } from "src/prisma/prisma.service";

import { Injectable, NotFoundException } from "@nestjs/common";

import { CreateOfferDto } from "./dto/create-offer.dto";
import { UpdateOfferDto } from "./dto/update-offer.dto";

@Injectable()
export class OfferService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createOfferDto: CreateOfferDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: createOfferDto.userId },
    });

    if (user == null) {
      throw new NotFoundException("User not found");
    }

    return this.prisma.offer.create({
      data: {
        name: createOfferDto.name,
        link: createOfferDto.link,
        priceThreshold: createOfferDto.priceThreshold,
        userId: createOfferDto.userId,
      },
    });
  }

  async findAll() {
    return this.prisma.offer.findMany({
      include: {
        users: true,
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.offer.findUnique({
      where: { id },
      include: {
        users: true,
      },
    });
  }

  async update(id: number, updateOfferDto: UpdateOfferDto) {
    return this.prisma.offer.update({
      where: { id },
      data: {
        link: updateOfferDto.link,
        name: updateOfferDto.name,
        priceThreshold: updateOfferDto.priceThreshold,
      },
    });
  }

  async remove(id: number) {
    return this.prisma.offer.delete({ where: { id } });
  }
}
