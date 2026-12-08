import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({ example: 9020357, description: 'Global user ID' })
    id_global: number;

    @ApiProperty({ example: 'password123', description: 'User password' })
    password: string;

    @ApiProperty({ example: 'Production' })
    department: string;

    @ApiProperty({ example: 'TRIM 4' })
    sector: string;

    @ApiProperty({ example: '03-A' })
    group: string;

    @ApiProperty({ example: 'Operator' })
    position: string;
}