
import {
    Body,
    Controller,
    Get,
    Post,
    Res,
} from '@nestjs/common';

import type { Response } from 'express';

import { CreateUserDto } from './dto/create-user.dto.js';
import { LoginUserDto } from './dto/login-user.dto.js';
import { UsersService } from './users.service.js';
import { DocumentUserCreate, DocumentUserLogin } from '../docs/users.docs.js';

@Controller('users')
export class UsersController {

    constructor(private usersService: UsersService) {}

    @Post('create')
    @DocumentUserCreate()
    async createUser(@Body() data: CreateUserDto) {
        return this.usersService.createUser(data);
    }

    @Post('login')
    @DocumentUserLogin()
    async loginUser(
        @Body() data: LoginUserDto,
        @Res({ passthrough: true }) response: Response,
    ) {
        const user = await this.usersService.loginUser(data);

        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict' as const,
            maxAge: 8 * 60 * 60 * 1000,
        };

        response.cookie('userId', String(user.id), cookieOptions);
        response.cookie('idGlobal', String(user.id_global), cookieOptions);
        response.cookie('position', user.position, cookieOptions);

        return {
            message: 'Login successful',
            user,
        };  
    }
}
