import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthControllerV1 } from './auth.controller';
import { PrismaService } from 'src/common/services/prisma/prisma.service';
import { GoogleOauthService } from 'src/common/services/prisma/google-oauth.service';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule,
    JwtModule.registerAsync({
      global: true,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('jwt.secret', { infer: true }),
        signOptions: {
          expiresIn: config.get<string>('jwt.expiresIn', { infer: true }),
        },
      }),
    }),
  ],
  controllers: [AuthControllerV1],
  providers: [AuthService, PrismaService, GoogleOauthService],
})
export class AuthModule {}
