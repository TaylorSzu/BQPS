import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { LoginUserDto } from './dto/login-user.dto.js';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) {}

    async createUser(data: CreateUserDto) {
        const user = await this.prisma.user.findUnique({
            where: {
                id_global: data.id_global,
            },
        });

        if (user) {
            throw new ConflictException('User already exists');
        }

        return this.prisma.user.create({
            data: {
                id_global: data.id_global,
                password: data.password,
                department: data.department,
                sector: data.sector,
                group: data.group,
                position: data.position,
            },
        });
    }

    async loginUser(loginUserDto: LoginUserDto) {
        const foundUser = await this.findUserByGlobalId(loginUserDto.id_global);

        if (foundUser.password !== loginUserDto.password) {
            throw new UnauthorizedException('Invalid password');
        }

        const user = { id: foundUser.id, id_global: foundUser.id_global, position: foundUser.position };
        return user;
    }

    async findUserByGlobalId(id_global: number) {
        const foundUser = await this.prisma.user.findUnique({
            where: {
                id_global: id_global,
            },
        });
        
        if (!foundUser) {
            throw new ConflictException('User not found');
        }
        return foundUser;
    }

}
