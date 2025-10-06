import { Injectable } from '@nestjs/common';
import { PrismaModuleTsService } from 'src/prisma/prisma.service';
import { AuthDto } from './dto';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaModuleTsService) {}
  signup(dto: AuthDto) {
    return {
      msg: 'I am signed up',
      data: dto,
    };
  }

  signin() {
    return {
      msg: 'i am signed in',
    };
  }
}
