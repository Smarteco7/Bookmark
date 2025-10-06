import { Global, Module } from '@nestjs/common';
import { PrismaModuleTsService } from './prisma.service';

@Global()
@Module({
  providers: [PrismaModuleTsService],
  exports: [PrismaModuleTsService],
})
export class PrismaModule {}
