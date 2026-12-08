import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterPartDto } from './dto/register-part.dto.js';
import { UpdatePartDto } from './dto/update-part.dto.js';

@Injectable()
export class PartService {
    constructor(private prisma: PrismaService) {}

    async registerPart(data: RegisterPartDto) {
        const existingPart = await this.findPartByCode(data.part_code);
        if (existingPart.part_code === data.part_code) {
            throw new Error('Part already exists');
        }
        return await this.prisma.part.create({data});
    }

    async findAllParts() {
        const part = await this.prisma.part.findMany();
        
        if (part.length === 0) {
            throw new NotFoundException('No parts found');
        }
        return part;
    }

    async updatePart(id: number,data: UpdatePartDto) {
        const existingPart = await this.findPartByCode(data.part_code);
        return await this.prisma.part.update({
            where: {
                id: id,
            },
            data: data,
        });
    }

    async findPartByCode(part_code: string){
        const part = await this.prisma.part.findUnique({
            where: {
                part_code: part_code,
            },
        });

        if (!part) {
            throw new NotFoundException('Part not found');
        }
        return part;
    }
}
