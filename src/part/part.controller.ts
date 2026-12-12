import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';

import { PartService } from './part.service.js';
import { RegisterPartDto } from './dto/register-part.dto.js';
import { UpdatePartDto } from './dto/update-part.dto.js';
import { DocumentPartCreate, DocumentPartDelete, DocumentPartFindAll, DocumentPartFindByCode, DocumentPartUpdate } from '../docs/part.docs.js';


@Controller('part')
export class PartController {
    constructor(private partService: PartService) {}

    @Post()
    @DocumentPartCreate()
    async registerPart(@Body() data: RegisterPartDto) {
        return this.partService.registerPart(data);
    }

    @Get()
    @DocumentPartFindAll()
    async findAllParts() {
        return this.partService.findAllParts();
    }

    @Get(':part_code')
    @DocumentPartFindByCode()
    async findPartByCode(@Param('part_code') part_code: string) {
        return this.partService.findPartByCode(part_code);
    }

    @Put(':id')
    @DocumentPartUpdate()
    async updatePart(
        @Param('id', ParseIntPipe) id: number,
        @Body() data: UpdatePartDto,
    ) {
        return this.partService.updatePart(id, data);
    }

    @Delete(':id')
    @DocumentPartDelete()
    async deletePart(@Param('id', ParseIntPipe) id: number) {
        return this.partService.deletePart(id);
    }
}

