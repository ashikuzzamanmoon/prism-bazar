import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe, VersioningType } from "@nestjs/common";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { WINSTON_MODULE_NEST_PROVIDER } from "nest-winston";
import { NestExpressApplication } from "@nestjs/platform-express";
import { join } from "path";
import * as fs from "fs";

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, { bufferLogs: true });
  app.useLogger(app.get(WINSTON_MODULE_NEST_PROVIDER));
  const logger = app.get(WINSTON_MODULE_NEST_PROVIDER);

  // Serve local uploaded files statically
  const uploadsDir = join(process.cwd(), "public", "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  app.useStaticAssets(uploadsDir, {
    prefix: "/uploads/",
  });

  app.enableCors({
    origin: [
      "https://portal.prismbazar.com",
      "https://admin.prismbazar.com",
      "https://prismbazar.com",
      "https://www.prismbazar.com",
      "http://prismbazar.com",
      "http://www.prismbazar.com",
      "http://admin.prismbazar.com",
      "http://localhost:3001",
      "http://localhost:3000",
      "http://localhost:5001",
      "http://localhost:5000",
      "http://189.72.187.187:3000",
      "http://189.72.187.187:5001",
      "http://189.72.187.187:5000",
      "http://189.72.187.187",
    ],
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.setGlobalPrefix("api", {
    exclude: ["/"],
  });
  app.enableVersioning({
    type: VersioningType.URI,
  });

  if (process.env.NODE_ENV !== "production") {
    const config = new DocumentBuilder()
      .setTitle("Prism Bazar Server")
      .setDescription("Prism Bazar E-commerce Server API is running")
      .setVersion("1.0")
      .addServer("http://localhost:9001", "Local Development")
      .addBearerAuth(
        {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
        "access-token",
      )
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup("api/docs", app, document, {
      swaggerOptions: {
        persistAuthorization: true,
      },
    });
  }

  const port = process.env.PORT || 9001;
  await app.listen(port, "0.0.0.0");
  const appUrl = await app.getUrl();
  logger.log(`Server is running on ${appUrl}`, "Bootstrap");
}

bootstrap();
