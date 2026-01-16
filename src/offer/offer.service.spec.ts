/* eslint-disable @typescript-eslint/unbound-method */
import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { PrismaService } from "../prisma/prisma.service";
import { OfferService } from "./offer.service";

describe("OfferService", () => {
  let service: OfferService;
  let prisma: PrismaService;

  const mockOffer = {
    id: 1,
    link: "https://example.com",
    priceThreshold: 100,
    name: "Test Offer",
    users: {
      id: 2,
      email: "test@gmail.com",
    },
  };

  const mockUser = {
    id: 2,
    email: "test@gmail.com",
  };

  const mockPrismaService = {
    offer: {
      findMany: jest.fn().mockResolvedValue([mockOffer]),
      findUnique: jest.fn().mockResolvedValue(mockOffer),
      create: jest.fn().mockResolvedValue(mockOffer),
      update: jest.fn().mockResolvedValue(mockOffer),
      delete: jest.fn().mockResolvedValue(mockOffer),
    },
    user: {
      findUnique: jest.fn().mockResolvedValue(mockUser),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OfferService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<OfferService>(OfferService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("findAll", () => {
    it("should return an array of offers", async () => {
      const result = await service.findAll();
      expect(result).toEqual([mockOffer]);
      expect(prisma.offer.findMany).toHaveBeenCalled();
    });
  });

  describe("findOne", () => {
    it("should return a single offer", async () => {
      const result = await service.findOne(1);
      expect(result).toEqual(mockOffer);
      expect(prisma.offer.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
        include: { users: true },
      });
    });
  });

  describe("create", () => {
    it("should create a new offer", async () => {
      const dto = {
        link: "https://example.com",
        priceThreshold: 100,
        name: "Test",
        userId: 1,
      };
      const result = await service.create(dto);
      expect(result).toEqual(mockOffer);
      expect(prisma.offer.create).toHaveBeenCalled();
    });
  });

  describe("update", () => {
    it("should update an offer", async () => {
      const dto = { priceThreshold: 150 };
      const result = await service.update(1, dto);
      expect(result).toEqual(mockOffer);
      expect(prisma.offer.update).toHaveBeenCalled();
    });
  });

  describe("remove", () => {
    it("should delete an offer", async () => {
      const result = await service.remove(1);
      expect(result).toEqual(mockOffer);
      expect(prisma.offer.delete).toHaveBeenCalled();
    });
  });
});
