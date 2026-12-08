import { ApiProperty } from "@nestjs/swagger";

export class LoginUserDto {
    @ApiProperty({ description: 'The global ID of the user', example: 9020357 })
    id_global: number;
    
    @ApiProperty({ description: 'The password of the user', example: 'password123' })
    password: string;
}