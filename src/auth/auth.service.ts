import { Injectable } from '@nestjs/common';
import { PrismaModuleTsService } from 'src/prisma/prisma.service';

@Injectable({})
export class AuthService {
  constructor(private prisma: PrismaModuleTsService) {}
  signup() {
    return {
      msg: 'I am signed up',
    };
  }

  signin() {
    return {
      msg: 'i am signed in',
    };
  }
}
