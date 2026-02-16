import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginAuthDto } from './dto/login-auth.dto';
import { RegisterAuthDto } from './dto/register-auth.dto';
import { LoginWithGoogleAuthDto } from './dto/login-with-google.dto';
import { successResponse } from 'src/utils/response.utils';

@Controller({ path: 'auth', version: '1' })
export class AuthControllerV1 {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(200)
  async login(@Body() loginAuthDto: LoginAuthDto) {
    const data = await this.authService.login(loginAuthDto);

    // res.setHeader('Authorization', `Bearer ${access_token}`);

    // res.cookie('refresh_token', refresh_token, {
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV === 'production',
    //   sameSite: 'strict',
    //   path: '/',
    //   maxAge: 7 * 24 * 60 * 60, // 7 hari
    // });

    return successResponse(data, 'Login successful');
  }

  @Post('/login/google')
  async loginWithGoogle(
    @Body() loginWithGoogleAuthDto: LoginWithGoogleAuthDto,
  ) {
    const data = await this.authService.googleLogin(
      loginWithGoogleAuthDto.id_token,
    );

    // res.setHeader('Authorization', `Bearer ${access_token}`);

    // res.cookie('refresh_token', refresh_token, {
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV === 'production',
    //   sameSite: 'strict',
    //   path: '/',
    //   maxAge: 7 * 24 * 60 * 60, // 7 hari
    // });

    return successResponse(data, 'Login successful');
  }

  @Post('register')
  async register(@Body() registerAuthDto: RegisterAuthDto) {
    const data = await this.authService.register(registerAuthDto);

    return successResponse(data, 'Registration successful', 201);
  }
}
