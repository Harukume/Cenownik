import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

import { AppService } from "./app.service";

@ApiTags("System")
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: "Get server welcome message" })
  @ApiResponse({
    status: 200,
    description:
      "Returns the default greeting to verify the server is running.",
  })
  getHello(): string {
    return this.appService.getHello();
  }
}
