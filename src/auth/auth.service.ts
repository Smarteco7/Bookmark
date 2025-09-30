import { Injectable } from '@nestjs/common';

@Injectable({})
export class AuthService {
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
