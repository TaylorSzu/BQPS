import { Module } from '@nestjs/common';
import { PartService } from './part.service.js';
import { PartController } from './part.controller.js';

@Module({
  providers: [PartService],
  controllers: [PartController]
})
export class PartModule {}
