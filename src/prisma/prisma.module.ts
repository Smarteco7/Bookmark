import { Module } from '@nestjs/common';
import { PrismaModuleTsService } from './prisma.service';

@Module({
  providers: [PrismaModuleTsService],
  exports: [PrismaModuleTsService],
})
export class PrismaModule {}
