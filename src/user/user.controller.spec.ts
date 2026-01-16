import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { UserController } from "./user.controller";
import { UserService } from "./user.service";

describe("UserController", () => {
  let controller: UserController;

  const mockUser = {
    id: 1,
    email: "test@example.com",
    name: "John Doe",
  };

  const mockUserService = {
    findAll: jest.fn().mockResolvedValue([mockUser]),
    findOne: jest.fn().mockResolvedValue(mockUser),
    create: jest.fn().mockResolvedValue(mockUser),
    update: jest.fn().mockResolvedValue(mockUser),
    remove: jest.fn().mockResolvedValue(mockUser),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: mockUserService,
        },
      ],
    }).compile();

    controller = module.get<UserController>(UserController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  describe("findAll", () => {
    it("should return an array of users", async () => {
      const result = await controller.findAll();
      expect(result).toEqual([mockUser]);
      expect(mockUserService.findAll).toHaveBeenCalled();
    });
  });

  describe("findOne", () => {
    it("should return a user by id", async () => {
      const result = await controller.findOne("1");
      expect(result).toEqual(mockUser);
      expect(mockUserService.findOne).toHaveBeenCalledWith(1);
    });
  });

  describe("create", () => {
    it("should create a user", async () => {
      const dto = { email: "test@example.com", name: "John Doe" };
      const result = await controller.create(dto);
      expect(result).toEqual(mockUser);
      expect(mockUserService.create).toHaveBeenCalledWith(dto);
    });
  });

  describe("update", () => {
    it("should update a user", async () => {
      const dto = { email: "example@gmail.com" };
      const result = await controller.update("1", dto);
      expect(result).toEqual(mockUser);
      expect(mockUserService.update).toHaveBeenCalledWith(1, dto);
    });
  });

  describe("remove", () => {
    it("should remove a user", async () => {
      const result = await controller.remove("1");
      expect(result).toEqual(mockUser);
      expect(mockUserService.remove).toHaveBeenCalledWith(1);
    });
  });
});
