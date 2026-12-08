
import { applyDecorators } from '@nestjs/common';
import {
    ApiBody,
    ApiOperation,
    ApiResponse,
    ApiTags,
} from '@nestjs/swagger';

import { CreateUserDto } from '../users/dto/create-user.dto.js';
import { LoginUserDto } from '../users/dto/login-user.dto.js';

export function DocumentUserCreate() {
    return applyDecorators(
        ApiTags('Users'),
        ApiOperation({ summary: 'Create a new user' }),
        ApiBody({ type: CreateUserDto }),
        ApiResponse({ status: 201, description: 'User created successfully' }),
        ApiResponse({ status: 409, description: 'User already exists' }),
    );
}

export function DocumentUserLogin() {
    return applyDecorators(
        ApiTags('Users'),
        ApiOperation({ summary: 'User login' }),
        ApiBody({ type: LoginUserDto }),
        ApiResponse({ status: 201, description: 'Login successful' }),
        ApiResponse({ status: 401, description: 'Invalid credentials' }),
    );
}
