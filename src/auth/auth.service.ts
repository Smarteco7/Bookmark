import { Injectable } from '@nestjs/common';
import { PrismaModuleTsService } from 'src/prisma/prisma.service';
import { AuthDto } from './dto';
import * as argon from 'argon2';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaModuleTsService) {}
  async signup(dto: AuthDto) {
    // generate password
    const hash = await argon.hash(dto.password);

    //push to db
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        hash,
      },
    });
    // return the saved user
    return user;
  }

  signin() {
    return {
      msg: 'i am signed in',
    };
  }
}
