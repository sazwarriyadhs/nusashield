import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix("api/v1");
  app.enableShutdownHooks();

  app.enableCors({
    origin: process.env.DASHBOARD_ORIGIN ?? "http://localhost:3002",
    methods: ["GET", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  });

  const port = Number(process.env.API_PORT ?? 3010);
  await app.listen(port, "0.0.0.0");

  console.log(`NusaShield API Gateway running on port ${port}`);
}

void bootstrap();
