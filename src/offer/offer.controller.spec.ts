import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { OfferController } from "./offer.controller";
import { OfferService } from "./offer.service";

describe("OfferController", () => {
  let controller: OfferController;

  const mockUser = {
    id: 2,
    email: "test@gmail.com",
  };

  const mockOffer = {
    id: 1,
    link: "https://example.com",
    priceThreshold: 100,
    name: "Test Product",
    userId: mockUser.id,
  };

  const mockOfferService = {
    findAll: jest.fn().mockResolvedValue([mockOffer]),
    findOne: jest.fn().mockResolvedValue(mockOffer),
    create: jest.fn().mockResolvedValue(mockOffer),
    update: jest.fn().mockResolvedValue(mockOffer),
    remove: jest.fn().mockResolvedValue(mockOffer),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OfferController],
      providers: [
        {
          provide: OfferService,
          useValue: mockOfferService,
        },
      ],
    }).compile();

    controller = module.get<OfferController>(OfferController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  it("should get all offers", async () => {
    const result = await controller.findAll();
    expect(result).toEqual([mockOffer]);
    expect(mockOfferService.findAll).toHaveBeenCalled();
  });

  it("should get one offer by id", async () => {
    const result = await controller.findOne("1");
    expect(result).toEqual(mockOffer);
    expect(mockOfferService.findOne).toHaveBeenCalledWith(1);
  });

  it("should create an offer", async () => {
    const dto = {
      link: "https://example.com",
      priceThreshold: 100,
      name: "Test",
      userId: 1,
    };
    const result = await controller.create(dto);
    expect(result).toEqual(mockOffer);
    expect(mockOfferService.create).toHaveBeenCalled();
  });

  it("should update an offer", async () => {
    const dto = { priceThreshold: 150 };
    const result = await controller.update("1", dto);
    expect(result).toEqual(mockOffer);
    expect(mockOfferService.update).toHaveBeenCalledWith(1, dto);
  });

  it("should delete an offer", async () => {
    const result = await controller.remove("1");
    expect(result).toEqual(mockOffer);
    expect(mockOfferService.remove).toHaveBeenCalledWith(1);
  });
});
