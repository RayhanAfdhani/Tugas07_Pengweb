import { Body, Controller, Post, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  @Post('login')
  login(@Body() dto: LoginDto) {
    if (
      dto.username !== this.config.get<string>('ADMIN_USERNAME') ||
      dto.password !== this.config.get<string>('ADMIN_PASSWORD')
    ) {
      throw new UnauthorizedException('Username atau password salah');
    }
    return {
      access_token: this.jwt.sign({ sub: 1, username: dto.username }),
    };
  }
}

