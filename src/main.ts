import { NestFactory } from "@nestjs/core";

import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

// docker run --name cenownik-db =p 5432:5432 -e POSTGRES_PASSWORD=password -d postgres
