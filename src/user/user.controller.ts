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

import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { UserService } from "./user.service";

@ApiTags("Users")
@Controller("user")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @ApiOperation({ summary: "Register a new user" })
  @ApiResponse({
    status: 201,
    description: "The user has been successfully created.",
  })
  @ApiResponse({ status: 409, description: "Email already exists." })
  async create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: "List all users" })
  @ApiResponse({
    status: 200,
    description: "Returns an array of all registered users.",
  })
  async findAll() {
    return this.userService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get user details by ID" })
  @ApiParam({ name: "id", description: "Numerical ID of the user" })
  @ApiResponse({ status: 200, description: "User found and returned." })
  @ApiResponse({ status: 404, description: "User not found." })
  async findOne(@Param("id") id: string) {
    return this.userService.findOne(+id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update user information" })
  @ApiParam({ name: "id", description: "Numerical ID of the user to update" })
  @ApiResponse({ status: 200, description: "User updated successfully." })
  async update(@Param("id") id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(+id, updateUserDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a user account" })
  @ApiParam({ name: "id", description: "Numerical ID of the user to remove" })
  @ApiResponse({ status: 200, description: "User deleted successfully." })
  async remove(@Param("id") id: string) {
    return this.userService.remove(+id);
  }
}
