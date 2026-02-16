import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UnprocessableEntityException, ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { Logger, VersioningType } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { ConfigService, ConfigType } from '@nestjs/config';
import { appConfig } from './config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  const appCfg = configService.get<ConfigType<typeof appConfig>>('app', {
    infer: true,
  }) as ConfigType<typeof appConfig> | undefined;

  if (!appCfg) {
    throw new Error('App config not loaded');
  }

  const port = appCfg.port;
  const appName = appCfg.name;

  app.use(cookieParser());

  app.setGlobalPrefix('api');

  app.enableVersioning({
    type: VersioningType.URI,
  });

  const whiteList: string[] = ['http://localhost:3000'];

  app.enableCors({
    origin: (
      origin: string | undefined,
      callback: (err: Error | null, allow?: boolean) => void,
    ) => {
      if (!origin || whiteList.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      exceptionFactory: (errors) => {
        const formattedErrors = errors.map((err) => ({
          field: err.property,
          messages: Object.values(err.constraints || {}),
        }));

        return new UnprocessableEntityException({
          statusCode: 422,
          message: 'Validation Error',
          data: null,
          errors: {
            name: 'VALIDATION_ERROR',
            message: null,
            validationErrors: formattedErrors,
          },
        });
      },
    }),
  );

  app.use(helmet());
  await app.listen(port);
  const logger = new Logger();
  logger.log(`${appName} running at port ${port}`);
}
bootstrap();
