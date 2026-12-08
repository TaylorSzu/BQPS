import { DocumentBuilder } from '@nestjs/swagger';

export const swaggerConfig = new DocumentBuilder()
    .setTitle('Production Management API')
    .setDescription('API for production management')
    .setVersion('1.0')
    .build();
