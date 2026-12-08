import { Module } from '@nestjs/common';
import { PartService } from './part.service.js';

@Module({
  providers: [PartService]
})
export class PartModule {}
